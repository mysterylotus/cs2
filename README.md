# Creative Suppliers Worksite

This is a fresh React and Vite version of the Creative Suppliers site. The homepage is the work index, and the Talent page at `/talent` has a searchable roster layout with category filters. Every project card opens an individual case study route such as `/work/bia-london`, `/work/harold-fry` or `/work/outernet-london`.

## Run locally

1. Open this folder in VS Code.
2. In Terminal, run `npm.cmd install`.
3. Run `npm.cmd run dev`.
4. Open the local address Vite prints in the terminal.

## Build for Cloudflare Pages

Run `npm.cmd run build`. Upload the generated `dist` folder contents to Cloudflare Pages, or connect the repository with a build command of `npm run build` and output directory `dist`.

## Add a project

Open `src/data/projects.ts` and add another object to the `projects` array. Give it a unique `slug`, title, category, summary and image. Use `youtubeId` if the full video should be embedded on that project's detail page. The homepage uses image thumbnails only, so it does not send visitors to YouTube when they click a project card. They go to the internal case study page instead.

Use an image URL or add a file to `public/images` and reference it as `/images/filename.jpg`.

## Notes

The work index and project detail page layout are inspired by the general editorial portfolio pattern in the references supplied by the user. This is an original implementation, not a copy of either reference site. Some images and video thumbnails are loaded from third-party URLs, so they require an internet connection and may be subject to third-party availability or rights.


## Talent roster

The `/talent` page includes sample profile cards to demonstrate the layout. Replace the sample names and image URLs in `src/App.tsx` with approved talent names and images before publishing. The search and category filters work locally.

## Landing page artwork

The homepage tiles pick up these files if they exist in `public/landing/` (any that are missing are skipped and the tile keeps its project still):

- `logo-loop.mp4` or `logo-loop.webm` — animated logo, plays muted on loop in the top-left tile
- `nightjar.svg` or `nightjar.png` — transparent artwork, leaps out of the top-middle tile on scroll
- `owl.svg` or `owl.png` — transparent artwork, leaps out of the bottom-left tile on scroll

## Resource page and email unlock

`/resources` lists free and locked resources. Titles and free content are in `src/data/resources.ts`. Locked content is in `worker/locked.ts` and is only sent to people who have opened an emailed link. Add LinkedIn and X addresses to `follow` in `src/data/resources.ts` to show the optional follow buttons.

Run `npm test` for the checks. To try the whole flow on your computer, where emails are written to a file and not sent:

1. `npm run build`
2. `npx wrangler d1 migrations apply cs2-resources --local -c wrangler.unlock.jsonc`
3. `npx wrangler dev -c wrangler.unlock.jsonc`

The live site uses `wrangler.jsonc`, which does not include the unlock. To switch it on:

1. Use the Workers Paid plan and set up creativesuppliers.co for Email Sending in Cloudflare.
2. Run `npx wrangler d1 create cs2-resources` and put the id in `wrangler.unlock.jsonc`.
3. Run the migration command above with `--remote` in place of `--local`.
4. Add a bot check, such as Cloudflare Turnstile, to the form.
5. Move the settings from `wrangler.unlock.jsonc` into `wrangler.jsonc`, then deploy.

This repository is public, so anyone can read `worker/locked.ts` on GitHub. Make the repository private before adding resources that really need to stay locked.
