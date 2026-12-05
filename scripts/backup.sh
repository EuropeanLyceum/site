#!/usr/bin/env bash
# Daily backup: database, uploaded files, admin prisma volume, server-only env files.
# cron: 0 3 * * * cd /root/site && ./scripts/backup.sh >> /root/site/backups/backup.log 2>&1
set -Eeuo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKUP_ROOT="$PROJECT_DIR/backups"
KEEP_DAYS="${KEEP_DAYS:-14}"
# docker compose prefixes volume names with the project (folder) name: site_admin-uploads, not admin-uploads
PROJECT="${COMPOSE_PROJECT_NAME:-$(basename "$PROJECT_DIR")}"

DATE=$(date +"%Y-%m-%d_%H-%M-%S")
BACKUP_DIR="$BACKUP_ROOT/$DATE"
umask 077   # env files hold secrets
mkdir -p "$BACKUP_DIR"
trap 'echo "[$(date)] BACKUP FAILED (line $LINENO)"; rm -rf "$BACKUP_DIR"' ERR

echo "[$(date)] Starting backup -> $BACKUP_DIR"

echo "[$(date)] PostgreSQL..."
docker exec postgres_db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB"' | gzip > "$BACKUP_DIR/liceum_postgres.sql.gz"
zcat "$BACKUP_DIR/liceum_postgres.sql.gz" | grep -q 'PostgreSQL database dump complete'

backup_volume() {  # <volume suffix> <archive name>
  local vol="${PROJECT}_$1"
  docker volume inspect "$vol" >/dev/null   # fail loudly instead of creating an empty volume
  echo "[$(date)] volume $vol..."
  docker run --rm -v "$vol":/data:ro -v "$BACKUP_DIR":/backup alpine \
    tar czf "/backup/$2" -C /data .
  gzip -t "$BACKUP_DIR/$2"
}
backup_volume admin-uploads admin-uploads.tar.gz
backup_volume admin-db admin-db.tar.gz

echo "[$(date)] config and env files..."
files=()
for f in docker-compose.yml nginx/nginx.conf .env admin_panel/.env.local frontend/.env.local frontend/.env.production; do
  [[ -f "$PROJECT_DIR/$f" ]] && files+=("$f")
done
tar czf "$BACKUP_DIR/config.tar.gz" -C "$PROJECT_DIR" "${files[@]}"

echo "[$(date)] Removing backups older than $KEEP_DAYS days..."
find "$BACKUP_ROOT" -mindepth 1 -maxdepth 1 -type d -mtime +"$KEEP_DAYS" -exec rm -rf {} +

du -sh "$BACKUP_DIR"/* | sed 's/^/    /'
echo "[$(date)] Backup completed successfully: $BACKUP_DIR"
