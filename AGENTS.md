# Instructions for the coding agent finishing this site

You are finishing a redesign of creativesuppliers.co. The pages are built and `npm run build` passes, but **nobody has opened them in a browser yet**. Your job is to check them, fix what is wrong and finish the open tasks below. Do not start again.

## Goal

The site must explain itself. Someone who has never heard of Creative Suppliers should land, understand what it does from the text on the first screen, and click through to learn what each part is and what is happening now. No separate briefing should be needed.

## Rules

- Work on `claude/text-first-site` or a branch made from it. Open the pull request against `release/landing-and-fork`, which is the live version. `main` is old.
- Never push or merge to `main`: Cloudflare deploys the live site from it automatically. Do not deploy. The owner approves every release.
- This repository is public. Do not add phone numbers, client details, money, deal terms, or anything about individual young people.
- Do not invent facts, quotes, clients, dates, results or journal posts. If a fact is missing, leave it out and list it in the pull request.
- No names or photos of new people without their written consent, and a parent's for anyone under 18.
- Do not put a "44 minutes" figure on The Fork pages. It was removed because the evidence is too weak.

## What is what

| Name | What it is |
| --- | --- |
| Creative Suppliers | The company. Four parts: Media, Studio, Rights, Data. |
| Creative Suppliers Media | Plans and places outdoor and field marketing, and makes the work. Leads the home page for now. |
| The Fork | A youth programme for Londoners aged 14 to 24, led by Life of Focus. In development, Croydon pilot planned. |
| Easy Money | The Fork's short animated film about money muling. In development. |
| Don't Forget to Daydream | Careers events in schools, plus Don't Forget to Daydream Studio, the agency that services them. Early stage. |
| BlackLifted Film Festival | Ealing, March 2027. Links out to https://blacklifted.com/. |
| Past credits | Productions Julian worked on personally. They are **not** Creative Suppliers projects. Keep them off the home page. |

## Design direction

- Text first. You land on words, then click through. No carousel, and no project videos or stills on the home page.
- Apple-like: very large type, generous and deliberate space, one idea per screen, full-width colour.
- No divider lines, boxed cards, small uppercase labels or decorative icons. If a line or gap has no job, remove it.
- Colours, spacing (`--gap`, `--edge`) and type sizes are in `src/styles.css`. Use those variables, not new values.
- Motion is GSAP with ScrollTrigger, through `useMotion` in `src/shared.tsx`. It cleans up on page change and does nothing for visitors who prefer reduced motion, so the CSS must always show the finished state.
- Copy is plain, warm and short. Say what a thing is. Avoid "empower", "vulnerable" and "at-risk".

## Where things are

- `src/Landing.tsx`: home. The leading service is the `OFFER` block at the top, so it can be swapped in one place.
- `src/Media.tsx`: `/media`, `/projects` (the `CURRENT` list), `/daydream`, `/work` and `/work/:slug`.
- `src/Journal.tsx`, `src/data/posts.ts`: the journal. One object per post; the author filter appears once there are two authors.
- `src/App.tsx`: routes, page titles, `/about`, `/talent`.
- `src/data/projects.ts`: past credits. Only entries marked `featured` are shown.
- `public/the-fork/`: four static pages (`/`, `easy-money/`, `evidence/`, `partners/`) sharing `fork.css` and `fork.js`. They use the GSAP files in `public/the-fork/js/`, not the npm package.

Versions: React 18, React Router 7, Vite 6, TypeScript 5.7, GSAP 3. Write for these and do not upgrade major versions as part of this work.

## Tasks, in order

1. **Check every page in a browser** at 360, 390, 768 and 1440 px wide: `/`, `/media`, `/projects`, `/daydream`, `/work`, one `/work/:slug`, `/journal`, one post, `/talent`, `/about`, and the four Fork pages. Fix overflow, clipped headlines, overlaps and text that is too small. Look hardest at these:
   - the home headline and its button on a 360 px phone (both should be visible without scrolling)
   - "Daydream" and "The Fork" in the full-screen home panels, which do not wrap
   - the header logo, which uses blend modes, on each background colour
   - the four header links on a 360 px phone
2. **Check the motion.** Scroll the home page both ways on a phone and a desktop, go to another page and come back, and resize. Nothing should stay hidden, jump or leave a blank gap. Then turn on reduced motion and confirm all text is visible.
3. **Click every link**, including the old Fork links `/the-fork/#evidence`, `#outcomes`, `#partner`, `#content` and `#contact`, which should redirect to the new pages. Confirm refresh works on `/media` and `/the-fork/evidence/` in the built site.
4. **Check the videos** on the `/work/:slug` pages. If one is unavailable, remove `featured` from that project.
5. **Accessibility:** one `h1` per page, visible keyboard focus, contrast of at least 4.5:1 for body text, and useful alt text.
6. **Page descriptions:** add a meta description and social sharing title and text for each page.
7. **Tidy up:** remove code and files the new pages no longer use, such as `founder.html`, once you have confirmed nothing links to them. List what you removed.
8. Run `npm run build`, then open the pull request with phone and desktop screenshots of every page.

## Done when

- A new visitor can answer these from the site alone: what does Creative Suppliers do, who is it for, what is it working on now, what are The Fork and Don't Forget to Daydream, and how do I get in touch?
- The build passes, tasks 1 to 5 are checked on the built site, and the pull request says what was and was not tested.

## Questions for the owner (do not guess)

- Which service should lead the home page? Media planning is a placeholder choice.
- Are the two journal posts approved? They are drafts written for the owner to edit. Do not publish more until contributors send their own words.
- How should CACE Events be credited for the festival, and is it spelled BlackLifted or Black Lifted?
- Which email address should The Fork partners page show? It currently shows a personal one, as the live page does.
