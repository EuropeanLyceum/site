#!/usr/bin/env bash
# Replaces the DB passwords (admin_panel + postgres roles), NEXTAUTH_SECRET and JWT_SECRET in .env
# with fresh random values, never printing them. Admins get signed out. Rolls back on failure.
# Run on the server: cd /root/site && ./scripts/rotate-secrets.sh
set -Eeuo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
ENV=.env
umask 077

old_app_pw=$(sed -nE 's#^DATABASE_URL=postgresql://admin_panel:([^@]*)@.*#\1#p' "$ENV")
# rollback writes the old app password back through SQL; refuse values that are URL-encoded or need quoting
safe='^[A-Za-z0-9._~+=/-]+$'
[[ $old_app_pw =~ $safe ]] || { echo "Unexpected DATABASE_URL format, nothing changed"; exit 1; }
for k in DATABASE_PASSWORD NEXTAUTH_SECRET JWT_SECRET; do
  grep -q "^$k=" "$ENV" || { echo "$k missing, nothing changed"; exit 1; }
done

./scripts/backup.sh   # keeps a copy of the current .env

app_pw=$(openssl rand -hex 24); pg_pw=$(openssl rand -hex 24)
auth=$(openssl rand -hex 32);   jwt=$(openssl rand -hex 32)

sql() { docker exec -i postgres_db psql -v ON_ERROR_STOP=1 -q -U postgres -d liceum; }
admin_db_ok() {  # admin panel answers a public, DB-backed API call
  for _ in $(seq 40); do
    docker exec nginx wget -qO- http://admin-panel:3001/admin/api/admin/faq 2>/dev/null | grep -q '"data"' && return 0
    sleep 3
  done
  return 1
}

# 1. postgres superuser: the app never logs in with it (local socket auth needs no password),
#    so it is rotated on its own, without rollback.
sql <<<"ALTER ROLE postgres PASSWORD '${pg_pw}';"
sed -i -E "s#^DATABASE_PASSWORD=.*#DATABASE_PASSWORD=${pg_pw}#" "$ENV"
cp "$ENV" "$ENV.before-rotate"

# 2. app password + auth secrets, with rollback
rollback() {
  trap - ERR
  echo "Rotation failed, restoring the old app password and secrets..."
  cp "$ENV.before-rotate" "$ENV"
  sql <<<"ALTER ROLE admin_panel PASSWORD '${old_app_pw}';"
  docker compose up -d --no-deps --force-recreate admin-panel
  admin_db_ok && echo "Old secrets restored, admin panel works." || echo "ADMIN PANEL DOWN: check docker logs admin-panel"
  exit 1
}
trap rollback ERR

sed -i -E \
  -e "s#^(DATABASE_URL=postgresql://admin_panel:)[^@]*@#\1${app_pw}@#" \
  -e "s#^NEXTAUTH_SECRET=.*#NEXTAUTH_SECRET=${auth}#" \
  -e "s#^JWT_SECRET=.*#JWT_SECRET=${jwt}#" "$ENV"
grep -q "admin_panel:${app_pw}@" "$ENV"
grep -q "^NEXTAUTH_SECRET=${auth}$" "$ENV"
grep -q "^JWT_SECRET=${jwt}$" "$ENV"

sql <<<"ALTER ROLE admin_panel PASSWORD '${app_pw}';"
docker compose up -d --no-deps --force-recreate admin-panel
admin_db_ok

trap - ERR
rm -f "$ENV.before-rotate"
echo "Done: DB passwords, NEXTAUTH_SECRET and JWT_SECRET replaced; admin panel is up. Admins must sign in again."
