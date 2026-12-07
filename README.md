# Task Board

A full-stack task board with an isolated board per visitor. Built with Next.js 16, Prisma 7 and PostgreSQL.

> Based on the [My Task Board challenge](https://devchallenges.io/challenge/my-task-board-app)
> by [devchallenges.io](https://devchallenges.io). This is an independent full-stack
> implementation and is not affiliated with or endorsed by devchallenges.io.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?logo=vercel)](https://task-board-prisma.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)


![Task Board](./docs/screenshots/task-board.png)

## Live demo

**https://task-board-prisma.vercel.app/**

No account needed: each visitor gets an isolated board through a signed session cookie.

## Features

- Create, edit and delete tasks
- Three statuses: `TODO`, `WONT_DO` and `COMPLETED`
- Six task icons and status-based visual styles
- Isolated board per visitor without sign-up
- Server-side validation with zod
- Responsive layout with Tailwind CSS
- Server Actions + React Server Components, no REST layer

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions) |
| UI | React 19, Tailwind CSS 4 |
| Database | PostgreSQL (Prisma Postgres) |
| ORM | Prisma 7 with `@prisma/adapter-pg` |
| Validation | zod 4 |
| Language | TypeScript 5 |
| Deploy | Vercel |

## How it works

The app has no login. On the first visit, the server creates an anonymous `User` and
signs a `sid` cookie with HMAC-SHA256, so the board belongs to that visitor. The cookie
is `httpOnly`, `sameSite=lax` and `secure` in production.

Reads and writes go through Server Actions:

- `getTasks()` renders the board in a Server Component.
- `createTask`, `updateTask` and `deleteTask` validate input with zod.
- Every mutation is filtered by `authorId`, so a visitor can never touch another board.

```mermaid
sequenceDiagram
    participant B as Browser
    participant N as Next.js
    participant D as PostgreSQL

    B->>N: GET /
    N-->>B: empty board (no session yet)
    B->>N: ensureSession() Server Action
    N->>D: create anonymous User
    N-->>B: Set-Cookie (signed sid)
    B->>N: refresh
    N->>D: getTasks(userId)
    D-->>N: tasks
    N-->>B: HTML + RSC payload

    B->>N: create / update / delete (Server Action)
    N->>N: validate with zod
    N->>D: mutation WHERE id AND authorId
    N-->>B: revalidated UI
```

## Security

- The session cookie is signed with HMAC-SHA256 and cannot be forged from the client.
- The cookie uses `httpOnly`, `secure` in production and `sameSite=lax`.
- Task mutations use `updateMany` / `deleteMany` filtered by `{ idTask, authorId }`, preventing IDOR.
- All form input is validated with zod on the server; client-side types are never trusted.
- Server Actions get Next.js origin checks out of the box.

## Getting started

### Requirements

- Node.js 20+
- pnpm
- A PostgreSQL database

### Setup

```bash
git clone https://github.com/Sepo14/task-board-prisma
cd task-board-prisma
pnpm install
cp .env.example .env
```

On Windows:

```powershell
Copy-Item .env.example .env
```

Fill `.env`:

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
SESSION_SECRET="<32-byte random secret>"
```

Generate a secret:

```bash
openssl rand -base64 32
```

Or with Node:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Apply migrations and start the dev server:

```bash
pnpm exec prisma migrate dev
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | Secret used to sign the session cookie |

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |
| `pnpm exec tsc --noEmit` | Type-check the project |
| `pnpm exec prisma migrate dev` | Create/apply migrations in development |
| `pnpm exec prisma migrate deploy` | Apply migrations in production |
| `pnpm exec prisma generate` | Regenerate the Prisma client |

## Project structure

```text
actions/        Server Actions (create, update, delete, session)
app/            App Router pages, layout and global styles
components/     UI components (forms, task card, slide-over)
lib/            Prisma client, session signing and zod schemas
prisma/         Schema and migrations
public/         Icons and static assets
src/generated/  Generated Prisma client (gitignored)
```

## Deployment

The app is deployed on Vercel with a Prisma Postgres database.

1. Import the repository in Vercel.
2. Add `DATABASE_URL` and `SESSION_SECRET` as environment variables.
3. Run `pnpm exec prisma migrate deploy` against the production database.
4. Deploy. `postinstall` regenerates the Prisma client during the build.

## Roadmap

- [ ] Real authentication (Auth.js / Better Auth)
- [ ] Drag-and-drop Kanban columns
- [ ] Search, filters and sorting
- [ ] Unit and E2E tests (Vitest + Playwright)
- [ ] Dark mode and toasts

## Credits

- **Original challenge, brief and design:** [My Task Board](https://devchallenges.io/challenge/my-task-board-app) by [devchallenges.io](https://devchallenges.io).
- **Design assets and icons:** provided as part of the challenge and remain the property of their original authors.
- **Full-stack implementation:** built with Next.js, Prisma and PostgreSQL.

This project is a learning and portfolio implementation of the challenge. It is not
affiliated with or endorsed by devchallenges.io.

## License

The source code of this implementation is released under the [MIT License](./LICENSE).
The original challenge brief, design and assets belong to devchallenges.io and their
respective authors, and are not covered by this license.
