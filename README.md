# Fieldwork Studio

A Next.js website with a small password-protected page editor backed by Neon Postgres.

## Set up the database

1. Create a Neon project and copy its pooled connection string.
2. In Neon SQL Editor, run the SQL in [`db/schema.sql`](./db/schema.sql) once.
3. Copy `.env.example` to `.env.local` and set:
   - `DATABASE_URL` to the Neon connection string.
   - `CMS_ADMIN_PASSWORD` to a strong, unique password.
   - `CMS_SESSION_SECRET` to a random secret. Generate a strong one with `openssl rand -hex 32`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin) to sign in and edit the Home, About, Services, Journal, and Contact pages. Use **Publish** on a page to save it to Neon and make the changes live.

The site uses the sample copy in `app/content/pages.ts` for any page that has not been saved in the database yet.

## Deploy

Add the same three environment variables to your hosting provider. The Neon database remains the persistent content store across deployments.
