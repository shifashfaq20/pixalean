# pixalean website

An immersive, scroll-driven website for **pixalean**, a creative and digital agency.
Built with Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger,
and Three.js via React Three Fiber.

## Quick start

Requires **Node.js 18.18 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Type-check only: `npm run typecheck`

Deploys as-is to Vercel (or any Node host that runs `next start`).

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Everything is optional for local development.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` | Send contact-form enquiries by email through [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` | Where enquiries go. Defaults to `pixalean@gmail.com`. |
| `CONTACT_WEBHOOK_URL` | Alternative: POST each enquiry as JSON to Zapier, Make, Slack, a CRM… |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID. Custom events also go to `window.dataLayer`. |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_FACEBOOK_URL` | Your real social profile links. Until set, links open a search for "pixalean". |

Without a delivery option, the contact form logs enquiries to the server console in development.
In production it shows a clear error with a pre-filled email link, so no enquiry is silently lost.

## Adding your content (no code needed)

Most content is just files dropped into folders inside `public/`. The site finds them automatically when it builds; each folder has an `ADD-…-HERE.txt` note.

| What | Where | Notes |
| --- | --- | --- |
| **Actress / influencer work** | `public/work/<name>/` | `cover.jpg` is the main photo on the card; every other image in the folder (01.jpg, 02.jpg … 7–8 is ideal) appears on their gallery page. Portrait (4:5) photos look best. A new folder like `public/work/sajal-aly/` shows up automatically as "Sajal Aly". To set the role (Actress / Influencer / Model), a one-line description or follower count, add them to `talentEntries` in `lib/content.ts`. |
| **Brand logos** | `public/brands/` | SVG, or PNG with a transparent background. They scroll in the moving logo strip, greyscale until hovered. |
| **Shoot photos** | `public/production/01.jpg … 06.jpg` | The "From moodboard to media coverage" gallery. |
| **Service photos** | `public/services/<service-slug>.jpg` | One per service; the file names are listed in that folder's note. |
| **Opening walk video** | `public/intro/walk.webm` + `walk.mov` | Optional. A model walking **in place**, side view, facing **left**, with a transparent background (WebM VP9 alpha for Chrome/Android, MOV HEVC alpha for Safari/iPhone). Until added, an illustrated model walks instead. Tune `intro.speed` in `lib/content.ts` so her steps match the movement. |

Until a photo exists, a soft placeholder shows. In development (`npm run dev`) it also prints the exact file to add.

**Reach numbers** live in `reach` in `lib/content.ts`. Brand and talent counts fill themselves in from your folders; follower totals come from `followersM` on each talent; anything else (like campaign views) you type in. Stats without a number are hidden on the live site, so nothing made-up is ever shown.

All other wording (services, steps, articles, contact details) is in `lib/content.ts`, written in plain language for first-time visitors.

## Look and feel

- **Colours:** pink `#D12F70`, lilac `#E8E0FA`, blue `#2E44E6`, beige `#F3ECE2`, white, with text in deep navy `#141A4A`. Tokens are at the top of `app/globals.css` and mirrored in `tailwind.config.ts`.
- **Type:** Plus Jakarta Sans for headings and text; Unbounded only for the big all-caps statements (the hero headline, "Creative minds / Digital results", the final call); Instrument Serif italic for small accents.

## Project structure

```
app/
  layout.tsx              fonts, metadata, JSON-LD, nav/footer, motion boot script
  page.tsx                homepage section order
  globals.css             design tokens + all component styles
  services/[slug]/        one static page per service
  work/[slug]/            one gallery page per actress / influencer
  insights/[slug]/        one static page per article
  api/contact/route.ts    contact form endpoint (validation, honeypot, delivery)
  sitemap.ts, robots.ts, icon.svg, not-found.tsx
components/
  sections/               one file per homepage section (each owns its scroll choreography)
  layout/                 Nav (with scroll progress), Footer, MotionRoot, Analytics
  three/                  React Three Fiber scenes, lazy-loaded and paused off-screen
  art/                    line icons, the walking model illustration, CSS fallback shapes
  ui/                     SplitText (accessible), SmartLink (smooth anchors), Wordmark
lib/
  content.ts              site copy and data
  media.ts                finds photos, logos and the intro video in public/ at build time
  gsap.ts                 single place GSAP plugins are registered
  motion.ts               shared motion utilities and breakpoints
  sceneStore.ts           scroll/pointer values shared with the 3D render loops
  useDevice.ts, analytics.ts, events.ts, cssvars.ts
```

## How the motion works

The site follows one idea throughout: **something appears, scrolling opens it up to show more, then the next one takes over.**

| Section | Desktop | Mobile |
| --- | --- | --- |
| Opening walk | A model walks from right to left; the headline and arch appear behind her; she steps off-screen and the hero settles. Once per browser session, skippable (button, scroll, any key) | Same |
| Hero | Headline splits from the centre, the arch grows into a colour field, the 3D cluster opens outward | Scroll-linked split, no pin |
| From moodboard to media coverage | Pinned horizontal gallery; each photo grows at the centre and shows what the shoot includes | Swipe gallery |
| Brands and faces | Logo and name strips loop, and speed up while you scroll | Same |
| Faces we've worked with | Each cover opens from a narrow window to the full photo; tap for the gallery page | Same |
| Our reach | Numbers count up | Same |
| About | Centre-split panels, then each card opens out of its circle | Unpinned version |
| What we do | Horizontal journey: each service's photo opens up, its points appear one by one, then the next service slides in. Progress bar with jump-to dots | Photo opens, points appear |
| Digital | Split gate, interface pieces assemble, each takes a turn in the spotlight | Simple reveals |
| How we work | Each step's icon grows into a full card, then gives way to the next | Line draws, cards open |
| Trust | Each promise opens its detail as it reaches the middle of the screen | Same |
| Final call | Doors split from the centre, headline rises, 3D objects drift in | Unpinned |

Key rules, so it stays smooth:

- GSAP is the only engine moving scroll-linked elements. Each section creates its timelines
  inside `useGSAP` + `gsap.matchMedia()`, so everything is cleaned up on unmount and rebuilt
  when crossing the 900px breakpoint.
- Scrubbed animations use `scrub: true` (direct, no artificial lag). Native scrolling only.
- Breakpoints/motion queries live in `MQ` in `lib/motion.ts`. With
  `prefers-reduced-motion: reduce`, no pins or scroll choreography run and every section
  renders as a calm, fully readable page.
- 3D scenes are code-split, never server-rendered, paused when off-screen, use lower pixel
  ratio and particle counts on phones and low-power devices, and fall back to CSS shapes
  when WebGL is unavailable.
- Text is real HTML. Split headings render a hidden screen-reader copy plus an
  `aria-hidden` animated copy, so nothing is announced twice.

## Before launch

- Add the **photos** for each actress and influencer, the **brand logos**, and the shoot and service photos (see "Adding your content").
- Fill in the **reach numbers** you can stand behind.
- Add **verified testimonials** to the Trust section only with permission.
- Set the **social profile URLs** and a **contact delivery** option (see environment variables).
- Optional: add the **opening walk video**, and an Open Graph image at `app/opengraph-image.png` (1200x630).
