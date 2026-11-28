# Liftsesh 🏋️

Liftsesh is a free workout tracker. You log your lifts and your body weight, see your progress on charts, and keep a streak going.

## why tho

Most gym apps make you pay for basic stuff or have like 50 features you'll never use. So I made one that's free and simple. Log your workout and that's it.

## what it does

- log your routines and exercises
- track your body weight
- see your progress on charts
- keep a streak so you don't skip

## tech stack

- **Next.js 15 + React 19 + TypeScript**
- **Tailwind CSS + MUI** for styling and UI
- **Supabase** for login and the database
- **TanStack Query** for fetching data
- **Resend** for emails
- **GSAP / Framer Motion** for animations
- **Vercel** for hosting

## run it yourself

1. `npm install`
2. make a `.env.local` file with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   NEXT_PUBLIC_RESEND_API_KEY=
   NEXT_PUBLIC_SITE_URL=
   ```
3. `npm run dev`
4. open http://localhost:3000
