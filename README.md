# Body Pulse — January 2027 Applications

A standalone React + Vite application with English/French copy and a two-step applicant flow:
1. Collect name, email and phone.
2. Reveal the full application (group, private or both; goals; experience; availability; motivation).

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```

## Connect a NEW Supabase project
1. Create a separate Supabase project for January applications.
2. In its SQL Editor, run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key into `.env`.
4. Restart the Vite dev server.

Do not put a Supabase service-role key in this frontend.

## Important current scope
- Public application submission is wired to Supabase when environment variables are configured.
- Applicants do not need accounts.
- Public visitors cannot read submitted applications under the supplied RLS policy.
- A secure admin dashboard, email notifications, spam protection, and production deployment are not included yet; add these before public launch.
