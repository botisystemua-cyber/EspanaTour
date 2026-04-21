# CRM (React + TS + Tailwind + Supabase)

Сучасний ребілд функціональності референсного CRM (`*(ref).*` файли в корені — read‑only референс, не редагувати).

## Стек

- **Vite 5** + **React 18** + **TypeScript 5** (strict)
- **Tailwind CSS 3** (blue/white theme, див. `tailwind.config.ts`)
- **React Router 6**
- **Supabase JS** (Auth + Postgres + Realtime + RLS)
- **ESLint 9** (flat config) + **Prettier** (+ tailwind plugin)
- **class-variance-authority** + **clsx** + **tailwind-merge** — для примітивів
- **lucide-react** — іконки

## Скрипти

```bash
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # tsc -b && vite build
pnpm typecheck
pnpm lint
pnpm format
```

## Структура (feature‑sliced‑lite)

```
src/
├── app/                  # кореневі компоненти, роутер, layout
│   ├── App.tsx
│   └── AppLayout.tsx
├── features/             # бізнес‑фічі (екрани/флоу)
│   └── dashboard/
├── entities/             # моделі даних, DTO, мапери
│   ├── lead/
│   └── user/
├── shared/               # все переюзабельне
│   ├── api/              # supabase client
│   ├── config/           # env
│   ├── lib/              # cn(), helpers
│   ├── styles/           # globals.css
│   └── ui/               # Button, Input, Card, Badge
└── main.tsx
```

## Env

Скопіюй `.env.example` у `.env.local` та заповни:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Далі за планом

- Етап 1 — Auth + RLS + ролі
- Етап 2 — Схема БД (leads + details + довідники)
- Етап 3 — Ліди: список + CRUD
- Етап 4 — Фільтри + пошук + колонки
- Етап 5 — Дашборд‑воронка
- Етап 6 — Адмінка
- Етап 7 — Нотифікації + Realtime
- Етап 8 — Деплой
