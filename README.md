# Shri Sant Ramteram Maharaj Adhyatmik Warkari Shikshan Sanstha Official Website

## 1. Install

```powershell
npm install
copy .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`. Never place the Supabase service-role key in this frontend.

## 2. Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase.sql`.
3. In Authentication > Providers, enable Email.
4. Create the founder account in Authentication > Users.
5. Add the account's UUID to `admin_profiles`:

```sql
insert into public.admin_profiles (user_id, role, is_active)
values ('FOUNDER_AUTH_USER_UUID', 'founder', true)
on conflict (user_id) do update set role = 'founder', is_active = true;
```

The founder/admin signs in at `/admin`. The panel checks the authenticated user through the existing `public.is_admin()` database function, which verifies the active Founder/Admin profile. Public writes remain restricted by the existing row-level security policies.

Storage bucket `institution-media` is public for published media. Use signed or restricted uploads for private content. Do not make enquiry or contact tables public.
The existing `events.image_url` column supports one cover photo per event; multiple event photos would require an approved schema change.

## 3. GitHub Pages deployment

```powershell
npm run build
```

Push the project to a GitHub repository on the `main` branch. In GitHub, open Settings > Pages, select GitHub Actions as the source, and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as repository secrets. The workflow deploys `dist` automatically. Hash routing keeps existing routes compatible with GitHub Pages; `public/404.html` redirects direct `/admin` and public-page requests to their hash routes. Replace placeholders in `public/robots.txt` and `public/sitemap.xml` with the final public domain or repository URL.

## 4. Operational limits

- Supabase and Vercel free tiers have usage and bandwidth limits.
- The phone number is from the supplied specification and must be confirmed by the institution before publishing.
- Institution photographs, founder details, verified staff profiles, and exact map coordinates are deliberately not fabricated.
- Admission submission is an enquiry only; it does not confirm admission.
