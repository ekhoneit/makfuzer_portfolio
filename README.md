# Md. Makfuzer Rahman — Portfolio

Personal site for **Md. Makfuzer Rahman, Managing Director of ekhone.com**, with a built-in admin panel at `/admin_panel`.

**Stack:** Next.js 16 (App Router) · Prisma + PostgreSQL (Supabase) · Better Auth (single admin) · Cloudinary uploads · Tailwind CSS · Motion · Lenis

## Sections (all editable in the admin)

| Site section | Admin page |
| --- | --- |
| Hero, About, Contact details, Socials | Profile |
| Highlight numbers | Highlight numbers |
| Career journey timeline | Journey |
| Expertise cards | Expertise |
| Ventures (flagship + others) | Ventures |
| Awards, talks, features | Recognition |
| Testimonials | Testimonials |
| Articles, interviews, talks | Insights |
| "Trusted by" logo strip | Clients |
| Contact form enquiries (by topic) | Inbox |

Empty sections are hidden automatically. Without a profile photo, a drawn placeholder portrait is shown.

## Setup

```bash
cp .env.example .env      # fill in the values
npm install
npm run db:deploy         # create tables
npm run db:seed           # load starter content from data/portfolio.json
npm run dev
```

Admin: http://localhost:3000/admin_panel — sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` (password ≥ 12 chars).

If the database is unreachable, the public site falls back to `data/portfolio.json`.

## Deploy with Docker (Dokploy)

The `Dockerfile` builds a small image (~230 MB: Next.js `standalone` server on `node:22-alpine`).

1. Dokploy → Create Application → connect this GitHub repo, branch `main`.
2. **Build Type:** Dockerfile · **Docker File:** `Dockerfile` · **Docker Context Path:** `.`
3. **Environment:** paste the values from `.env`, and change:
   - `BETTER_AUTH_URL` → the live URL, e.g. `https://makfuzer.com`
   - `DATABASE_URL` → on the same VPS, the internal DB host is fastest (no public internet round-trip).
4. **Domains:** add the domain, container port **3000**, HTTPS on.

No build arguments are needed: every setting is read at runtime, so the image contains no secrets.

**Database changes:** migrations do not run inside the container. When `prisma/schema.prisma` changes, run `npm run db:deploy` from your PC before deploying.
