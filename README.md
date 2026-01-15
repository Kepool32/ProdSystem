# Система управления продуктами

Фулстак приложение для управления продуктами с автоматическим распределением по коробкам (5 продуктов на коробку).

## Быстрый старт

```bash
cd server && npm install && npm run start:dev
cd client && npm install && npm run dev
```

`.env` файлы создаются автоматически при первом запуске.

## Структура

- `client/` - Frontend (Vite + React + TypeScript)
- `server/` - Backend (NestJS + PostgreSQL)

## Функционал

- Добавление продуктов с проверкой дубликатов
- Автоматическое распределение по коробкам (5 шт/коробка)
- Удаление продуктов и коробок
- Поиск продуктов
- Статистика в реальном времени
- Генерация JSON отчетов

## Технологии

**Backend:** NestJS, TypeScript, PostgreSQL, TypeORM, Swagger, Docker  
**Frontend:** Vite, React, TypeScript, Zustand, Axios

## API

Swagger документация: http://localhost:3000/api
