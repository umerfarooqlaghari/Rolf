# Platinum Asone — booking website

One-page booking site for a solo keyboard player and soul vocalist based in Fontana, CA.

- **Next.js 16** (App Router) + **Tailwind CSS 4**
- **Motion** (Framer Motion) for scroll reveals, the genre picker, count-ups and the frosted header
- A hand-written canvas particle engine for the hero (`app/components/ParticleHero.tsx`): thousands of sub-pixel particles form the words "As One", ripple like a sound wave, swirl away from the cursor and burst on click. It pauses off-screen and stays still for visitors who prefer reduced motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All copy, genres, venues and video links live in `app/content.ts`.

Before launch, replace the placeholders there:

- `contact.phone`, `contact.email`, `contact.instagram`, `contact.instagramUrl`

The booking and "notify me" forms currently open the visitor's email app addressed to `contact.email`. Connect them to a form backend (an API route, Formspree, Resend…) when one is chosen.
