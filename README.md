# ECOQUEST: BIOGLOW

Оқушыларға арналған тегін экологиялық ойын. Тапсырманы орында → фото-дәлел жүкте → мұғалім мақұлдасын → эко-койын жина → сандық орманыңды өсір.

An interactive environmental game for school students, fully in Kazakh. Built with Next.js, TypeScript, Tailwind CSS and Supabase. Designed to run entirely on free tiers (GitHub Free, Vercel Hobby, Supabase Free).

---

## Features

- Email/password registration and login for students
- Student profile: full name, school, class
- 5 environmental tasks (birdhouse, tree planting, waste sorting, flowers, schoolyard cleanup)
- Photo proof upload to Supabase Storage (private bucket, 4 MB limit)
- Admin review: approve / reject with a comment
- Approved tasks award Eco-Coins atomically
- Digital forest grows with coins (1 tree per 100 coins, 4 growth stages)
- Student and class leaderboards
- Simple admin dashboard with stats, filters, review queue and top students
- Fully responsive, animated, green eco design
- All interface text in Kazakh

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions, Proxy) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database + Auth + Storage | Supabase (Free plan) |
| Hosting | Vercel (Hobby, free) |
| Repo | GitHub (Free) |

## Project structure

```
src/
  app/
    page.tsx                 Landing page
    (auth)/kiru              Login
    (auth)/tirkelu           Registration
    (app)/tapshyrmalar       Tasks + task detail
    (app)/orman              Digital forest
    (app)/korsetkishter      Leaderboards
    (app)/mansap             Profile + submissions
    (app)/admin              Admin dashboard
  components/                UI, forest SVG, forms, review cards
  lib/
    actions/                 Server Actions (auth, submissions, profile, admin)
    supabase/                Browser, server and admin Supabase clients
    auth.ts                  Session helpers / route guards
    data.ts                  Queries and signed photo URLs
  proxy.ts                   Session refresh + route protection
supabase/schema.sql          Tables, RLS, RPCs, views, storage policies, seed
```

## 1. Local setup

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.local.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> `SUPABASE_SERVICE_ROLE_KEY` is a server-only secret. Never expose it with a `NEXT_PUBLIC_` prefix and never commit `.env.local`.

### Create the Supabase project

1. Sign in at <https://supabase.com/dashboard> (GitHub login works).
2. **New project** → name `ecoquest-bioglow` → choose the region closest to you → set a database password → create.
3. Open **SQL Editor → New query**, paste the whole contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
4. Open **Project Settings → API** and copy:
   - Project URL
   - `anon` / publishable key
   - `service_role` / secret key

The SQL file is idempotent: it can be run again safely.

### Run locally

```bash
npm run dev
```

Open <http://localhost:3000>.

## 2. Create the administrator

1. Register a normal account on the site (for example with the teacher's email).
2. In Supabase **SQL Editor**, run:

```sql
update public.profiles
   set role = 'admin'
 where id = (select id from auth.users where email = 'teacher@example.com');
```

3. Sign out and sign in again. The **Әкімші** link appears in the navigation.

## 3. Deploy to Vercel (free)

1. Push the repository to GitHub (already done for this project).
2. Go to <https://vercel.com/new>, sign in with GitHub, import the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add the same four environment variables from `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` = your production URL (for example `https://ecoquest-bioglow.vercel.app`)
5. Deploy. No credit card is required on the Hobby plan.

### Supabase Auth settings

- Email confirmation is bypassed for registration because accounts are created server-side with `email_confirm: true` using the service role key. This keeps the flow simple for students.
- In **Authentication → URL Configuration**, set the Site URL to your Vercel URL. No email redirects are required by this app.

## 4. Security model

- Row Level Security is enabled on `profiles`, `tasks` and `submissions`.
- Students can only read their own submissions (admins read all).
- Students cannot update their own coins or role. Profile edits go through `update_my_profile()`.
- Reviewing a submission goes through `review_submission()`, which checks `is_admin()`, locks the row and awards coins atomically.
- Photos live in a private `proofs` bucket. Access is limited to the owner and admins; the UI uses short-lived signed URLs.
- One pending and one approved submission per student per task (partial unique indexes).
- Server Actions re-check the session and role on every mutation.

## 5. Free tier notes

- Supabase Free: 500 MB database, 1 GB storage, 5 GB egress. Photos are limited to 4 MB.
- Vercel Hobby: free for personal/non-commercial projects.
- GitHub Free: unlimited public repositories.
- No paid APIs, domains or subscriptions are used. The site runs on the free `*.vercel.app` domain.

## 6. Useful commands

```bash
npm run dev      # local development
npm run build    # production build + type check
npm run start    # run the production build
npm run lint     # ESLint
```

## License

Educational project. Free to use and adapt for schools.
