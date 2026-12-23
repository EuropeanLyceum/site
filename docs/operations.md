# Обслуговування сайту

Сервер: `/root/site`, гілка `prod`. Усі команди нижче виконуються на сервері.

## Деплой

```bash
cd /root/site
./scripts/backup.sh
git fetch origin prod && git merge --ff-only origin/prod
docker compose build frontend admin-panel
docker compose up -d --no-deps --force-recreate --renew-anon-volumes frontend admin-panel
docker restart nginx        # nginx.conf змонтований файлом: reload підхоплює старий вміст
```

Перевірка з будь-якого комп'ютера: `BASE_URL=https://european-lyceum.pp.ua node --test tests/smoke.test.mjs` (очікується 19/19).

Якщо змінювався `nginx/nginx.conf`, спершу перевірте синтаксис:

```bash
docker run --rm --network site_school-network -v /root/site/nginx/nginx.conf:/etc/nginx/nginx.conf:ro \
  -v /root/certs/origin_cert_private_key.pem:/etc/ssl/cloudflare/origin.key:ro \
  -v /root/certs/origin_cert.pem:/etc/ssl/cloudflare/origin.pem:ro nginx:alpine nginx -t
```

## Бекапи

`scripts/backup.sh` щодня о 03:00 (cron) зберігає в `/root/site/backups/<дата>/`:
базу (`liceum_postgres.sql.gz`), завантажені файли (`admin-uploads.tar.gz`), том prisma та
`config.tar.gz` (compose, nginx.conf і `.env` із секретами). Зберігаються 14 днів. Журнал: `backups/backup.log`.

Бекапи лежать на тому ж сервері. Щоб пережити втрату сервера, періодично копіюйте їх собі:

```bash
scp -r "prod-server:$(ssh prod-server 'ls -d /root/site/backups/2* | tail -1')" .
```

Відновлення бази (перезапише поточні дані!):

```bash
zcat backups/<дата>/liceum_postgres.sql.gz | docker exec -i postgres_db psql -U postgres -d liceum
```

Відновлення файлів:

```bash
docker run --rm -v site_admin-uploads:/data -v /root/site/backups/<дата>:/b alpine tar xzf /b/admin-uploads.tar.gz -C /data
```

## Заміна секретів

`./scripts/rotate-secrets.sh` генерує нові паролі бази, `NEXTAUTH_SECRET` та `JWT_SECRET`, не показуючи їх,
перезапускає адмінку й перевіряє, що вона працює (інакше повертає старі значення). Після цього всім
адміністраторам треба увійти знову. Запускати після будь-якого витоку `.env`.

Вручну (це може зробити лише власник облікових записів):
- **Vercel**: Settings → Tokens, видалити старий токен.
- **Cloudflare**: змінити пароль і увімкнути двофакторну автентифікацію.
- **Пароль root на сервері**: `passwd`.

## Доступ до сервера

Вхід лише за SSH-ключем. Перевірити налаштування: `sshd -T | grep -Ei 'passwordauth|permitrootlogin'`.
Вимкнути вхід за паролем (спершу переконайтеся, що вхід за ключем працює!):

```bash
printf 'PasswordAuthentication no\nPermitRootLogin prohibit-password\n' > /etc/ssh/sshd_config.d/00-keys-only.conf
sshd -t && systemctl reload ssh
```

## Доступ до адмінки

Адмінка відкривається лише з IP-адрес у двох `map` на початку `nginx/nginx.conf`
(`$admin_login_allowed_cf` і `$admin_login_allowed_remote`). Додайте рядок `1.2.3.4 1; # хто` в обидва,
потім деплой nginx (перевірка синтаксису + `docker restart nginx`).

Надійніша альтернатива без списку IP: Cloudflare Zero Trust → Access → Applications → Self-hosted,
домен `european-lyceum.pp.ua`, шлях `/admin`, політика «Allow» з переліком e-mail адміністраторів.
Вхід тоді через одноразовий код на пошту. Після цього білий список у nginx можна прибрати.

## Моніторинг

- **CI** (`.github/workflows/ci-cd.yml`): на кожен PR у `prod` перевіряє lint, тести, збірку, Docker-образи і nginx.conf.
- **Uptime** (`.github/workflows/uptime.yml`): щогодини запускає smoke-тест проти живого сайту; якщо сайт
  недоступний, GitHub надсилає лист. GitHub призупиняє розклад після 60 днів без змін у репозиторії:
  тоді Actions → Uptime → Enable workflow.
