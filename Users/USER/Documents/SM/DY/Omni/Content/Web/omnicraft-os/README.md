# Olumide Income Content Command Center

A private content intelligence system for Olumide Sajowa — senior designer, design engineer, brand strategist, and vibe coder. Built to answer one question every day:

**"Based on who I am, what I have done, and what moves me closer to money, authority, or relocation — what should I post, and how do I turn it into income?"**

---

## What's inside

13 full views: Dashboard, What Should I Post?, Content Matrix, Script Studio, Weekly Planner, Income Lab, Asset Library, Offer Bank, Trend Radar, Pipeline (Kanban), Analytics, Proof Library, Settings.

The app works fully offline with zero API keys, using a local content generator built specifically around Olumide's voice, experience, and positioning. Add any AI provider key to upgrade generation quality — the app cascades through providers and always falls back to the local generator if every provider fails or no key exists.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The app redirects to `/dashboard`.

Without any Supabase or AI keys configured, the app runs entirely client-side using `localStorage` for persistence and the local content generator for all AI features. This is fully functional — you can use the whole product before setting up the backend.

---

## 2. Set up Supabase (optional but recommended for persistence across devices)

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL editor and run `lib/supabase/schema.sql` in full.
3. Copy your project URL and anon key into `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

4. Sign up once in the app (magic link auth) to create your user record — this auto-creates your `profiles` row via the database trigger.
5. Open `lib/supabase/seed.sql`, replace every `YOUR_USER_ID` with your actual `auth.users.id` (find it in Supabase → Authentication → Users), and run it to seed the Offer Bank.

> **Note on the current build:** This version ships with full local-first state management (Zustand + localStorage) so it works immediately without Supabase. The Supabase schema, RLS policies, and client/server helpers are fully built and ready — wiring the store to Supabase reads/writes is the next integration step once you confirm the product direction. All tables, policies, and triggers are production-ready as-is.

---

## 3. Add AI provider keys (optional)

The app checks providers in this order: your selected default → Gemini → Groq → OpenRouter → OpenAI → Anthropic → local fallback.

Add any of these to `.env.local`:

```
GEMINI_API_KEY=         # free tier: https://aistudio.google.com/apikey
GROQ_API_KEY=           # free tier: https://console.groq.com/keys
OPENROUTER_API_KEY=     # free models available: https://openrouter.ai/keys
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
DEFAULT_AI_PROVIDER=local   # or gemini | groq | openrouter | openai | anthropic
```

Recommended order to set up first: **Gemini, then Groq** — both have genuinely usable free tiers for this kind of generation.

Check connection status anytime in **Settings → AI Provider Status**.

---

## 4. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo directly in the Vercel dashboard. Add all your `.env.local` variables under **Project Settings → Environment Variables** before the first production deploy.

---

## 5. Add your logo

Replace the two placeholder files in `/public`:

- `/public/logo-dark.png` — shown when the app is in dark mode
- `/public/logo-light.png` — shown when the app is in light mode

The sidebar and mobile nav automatically swap between them based on the active theme.

---

## 6. How to use it daily

**Morning:** Open **What Should I Post?** Pick a timeframe, platform, and intent. Type one observation, opinion, or thing you noticed. Generate. You get a full strategy, copy-paste-ready post, alternate hooks, CTAs, a repurpose plan, and a video script — in one pass.

**When you finish a piece of work:** Add it to **Asset Library**, then generate content from it directly — before/after, breakdown, or case study angle.

**Weekly:** Open **Weekly Planner**. The rhythm is pre-set (Monday Authority, Tuesday Perspective, Wednesday Behind-the-Build, Thursday Proof, Friday Offer, Saturday Repurpose, Sunday Review) — fill empty slots from your **Income Lab** priority list.

**After publishing:** Log performance in **Analytics**. Over time this tells you which pillar, platform, and income route actually converts — not just what gets impressions.

**When you need a specific service:** Open **Offer Bank**, pick the offer, generate promotional content for it directly.

---

## Known limitations (honest list)

- **Supabase is schema-ready but not yet wired into the UI.** All reads/writes currently go through Zustand + localStorage. This means data is per-browser, not synced across devices, until the Supabase integration pass is done.
- **Auth is not yet implemented.** The schema supports magic-link auth and RLS, but there's no login screen yet — this is a single-user local app right now.
- **The local AI generator is template-based**, not a true LLM. It produces strong, on-voice content for the seeded topics and reasonable output for novel ones, but it will never match a connected provider's flexibility on completely unexpected inputs. Add a Gemini or Groq key for noticeably stronger generation on anything outside the patterns it recognises.
- **File upload for assets isn't wired to Supabase Storage yet** — the Asset Library currently stores metadata only, no actual image upload. The storage bucket and RLS policies are ready in the schema.
- **Drag-and-drop in Pipeline** uses native HTML5 drag events, not `@dnd-kit` (already in `package.json` for a future upgrade to smoother mobile-friendly dragging).

---

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zustand (state + persistence) · Supabase (schema ready) · Radix UI primitives · Framer Motion · Sonner (toasts) · Lucide icons

---

Built for Olumide Sajowa · OmniCraft Studios · Lagos
