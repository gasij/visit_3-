# AQUM CRM на Directus

Headless CRM для управления заявками, контактами, компаниями и сделками.

## Быстрый старт

```bash
# 1. Убедитесь, что Docker Desktop запущен

# 2. Скопировать переменные окружения (опционально)
cp .env.example .env

# 3. Запустить Directus и применить схему одной командой
npm run crm:setup

# Или по шагам:
npm run crm:up       # скачать образы и запустить (первый раз ~2-5 мин)
npm run crm:schema   # создать коллекции CRM

# 4. Открыть админку
open http://localhost:8055
```

### Если `crm:schema` падает с таймаутом

1. Проверьте, что Docker Desktop **запущен**
2. Дождитесь окончания `npm run crm:up` (образы ~90 МБ качаются)
3. Проверьте статус: `docker compose ps`
4. Смотрите логи: `npm run crm:logs`
5. Повторите: `npm run crm:schema`

**Логин по умолчанию:** `admin@aqum.dev` / `aqum_admin_2026`

## Коллекции CRM

| Коллекция  | Назначение                          |
|------------|-------------------------------------|
| `leads`    | Заявки с сайта и вручную            |
| `contacts` | Контакты клиентов                   |
| `companies`| Компании                            |
| `deals`    | Сделки и воронка продаж             |

## Токен для сайта

1. Войдите в Directus → **Settings → Access Tokens**
2. Создайте Static Token с правами **Create** на `leads`
3. Добавьте в `.env`:

```
DIRECTUS_URL=http://localhost:8055
DIRECTUS_TOKEN=ваш_токен
```

4. Перезапустите Next.js — форма «Связь» будет сохранять заявки в CRM.

## Команды

```bash
npm run crm:up       # Запустить Directus
npm run crm:down     # Остановить
npm run crm:logs     # Логи Directus
npm run crm:schema   # Применить CRM-схему
```
