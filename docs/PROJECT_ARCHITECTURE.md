# Architecture
One Next.js app (server components and server actions) with PostgreSQL. No microservices.
- `app/` pages, `lib/` server logic, `db/` versioned SQL migrations.
- Auth: scrypt password hashes, hashed session tokens in the database, 12 hour expiry, lockout after 5 failures.
- Permissions are checked on the server on every page.

## Departures from the preferred stack
- Plain SQL migrations with `pg` instead of Prisma: fewer dependencies and direct control of triggers. Trade-off: no generated types.
- JavaScript, not TypeScript, and plain CSS, not Tailwind/shadcn: chosen to keep this first build small. Convert before Milestone 2.

## Risks
Free hosting may sleep; free database storage and backups are limited. Plan backups before real data.
