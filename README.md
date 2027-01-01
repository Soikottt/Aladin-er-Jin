# DOPPCALL Publisher Intelligence Hub
Status: Milestone 1 foundation. Not deployed.

## Setup
1. Create a Neon database and set `DATABASE_URL` (see `.env.example`).
2. `npm ci && npm run migrate`
3. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then `npm run create-admin`.
4. `npm run dev` (scripts other than dev/build read variables from the shell).

## Render
Build: `npm ci && npm run build && npm run migrate`. Start: `npm start`. Set `DATABASE_URL`.

Check current Render and Neon free-tier limits before deploying; they were not verified for this build.
