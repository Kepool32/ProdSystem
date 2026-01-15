# Backend

NestJS API сервер для управления продуктами.

## Запуск

### С Docker (рекомендуется)
```bash
docker-compose up -d
```

### Локально
```bash
npm install
npm run start:dev
```

База данных создается автоматически при первом запуске.

## Технологии

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Swagger

## API

Swagger документация: http://localhost:3000/api

## Переменные окружения

`.env` файл создается автоматически. Настройте параметры БД при необходимости.
