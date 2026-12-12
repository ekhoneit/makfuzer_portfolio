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
