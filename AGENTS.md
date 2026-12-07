# AGENTS.md

Трекер сериалов. Монорепозиторий на Turborepo, пакетный менеджер pnpm.

## Структура
- `apps/api`: бэкенд на NestJS. Здесь же схема БД Drizzle и `drizzle.config.ts` (предполагаемо).
- `apps/web`: пользовательский фронтенд на Next.js (App Router).
- `apps/admin`: админка на Vite + React + Refine. Данные берёт из API через data provider Refine.
- `packages/shared`: общие Zod-схемы и типы, выведенные из них.
- `packages/ui`: общие компоненты shadcn/ui, тема и CSS-переменные. Используются и в `apps/web`, и в `apps/admin`.

Имена пакетов предлагаемые: `@tracker/shared` и `@tracker/ui`. Пути и имена сверь с реальными после создания репозитория.

## Стек
- Бэкенд: NestJS, PostgreSQL, Drizzle ORM, BullMQ (Redis), Socket.io.
- Валидация: Zod. На бэкенде через nestjs-zod. Схемы лежат в `packages/shared`, типы берутся через `z.infer`.
- Web: Next.js (App Router), Tailwind CSS v4, TanStack Query.
- Админка: Vite, React, Refine (headless), Tailwind CSS v4.
- UI: shadcn/ui, компоненты в `packages/ui`.

## UI и стили
- Компоненты shadcn/ui живут только в `packages/ui`. Новый компонент добавляй командой `pnpm dlx shadcn@latest add <имя>` из `packages/ui`. В `apps/*` компоненты shadcn не добавляй.
- Тема и CSS-переменные лежат в `packages/ui/src/styles/globals.css`. Цвета и радиусы меняй там, а не в приложениях.
- Главный CSS каждого приложения должен сканировать `packages/ui`: `@source "../../../packages/ui/src";`. Путь проверь по расположению файла.
- Next.js: в `next.config` добавь `transpilePackages` для `@tracker/ui` и `@tracker/shared`. Vite работает с исходниками пакетов без этого.
- В `apps/admin` логика данных (таблицы, формы, запросы) идёт через хуки Refine, отображение через компоненты из `@tracker/ui`. Собственные таблицы и формы не пиши, если подходящий компонент уже есть.

## Команды
Пакетный менеджер: pnpm.
- Установка: `pnpm install`
- Разработка: `pnpm --filter <имя из поля name в package.json> dev`
- Сборка: `pnpm turbo run build`
- Тесты: `pnpm turbo run test`
- Линт: `pnpm turbo run lint`
- Миграции: из папки с `drizzle.config.ts` командами `pnpm drizzle-kit generate` и `pnpm drizzle-kit migrate`.

## Правила
- Не дублируй типы в `apps/*`. Изменение формата данных начинай в `packages/shared`, затем обнови бэкенд и фронтенд.
- Не дублируй компоненты интерфейса в `apps/*`. Общие компоненты правь в `packages/ui`.
- Не выполняй деструктивные команды: `drizzle-kit drop` и `drizzle-kit push --force` удаляют данные.
- Миграции создавай через `drizzle-kit generate`. Уже применённые SQL-файлы не редактируй вручную.
- Секреты только в `.env`. Значения не пиши ни в код, ни в этот файл. Переменные, доступные клиенту в Next.js, имеют префикс `NEXT_PUBLIC_`, секреты туда не выносятся.
- Тяжёлые и отложенные задачи выполняй через BullMQ, а не внутри HTTP-обработчиков.
