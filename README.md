# Rahul Kumar Portfolio

Production-oriented Next.js portfolio with Supabase administration, PostgreSQL, Storage, and server-side validation.

## Local development

1. `npm install`
2. Copy `.env.example` to `.env.local`
3. Configure the Supabase environment variables
4. Run `npm run dev`
5. Open `http://localhost:3000`

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migration.sql` in the Supabase SQL Editor.
3. Enable Email authentication.
4. Create an admin account for `rahulkumardayscame@gmail.com`.
5. Disable public sign-ups.
6. Configure storage policies for the admin account.

Storage buckets:

- `profile-images`
- `project-images`
- `certificates`
- `resumes`

## Contact email

The contact API validates name, email, message, and honeypot values. Configure a provider such as Resend before production delivery.

## Deployment

1. Create a GitHub repository and push this project.
2. Import the repository in Vercel.
3. Set all variables from `.env.example` in Vercel Project Settings.
4. Deploy.
5. Configure the custom domain and DNS in Vercel.

Never commit `.env.local` or any Supabase service-role key.
