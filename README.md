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

## Mystery Lotus page

`/mystery-lotus` holds clothing, incense, two meditation tools and music. Everything you will want to change is in `src/data/shop.ts`:

- **Clothing:** add an item with a photo, price and Stripe Payment Link. Until it has all three, and `seller` has an address, delivery and returns text, the item shows "Coming soon" and cannot be bought.
- **Incense:** links to Lotus Zen Incense, who sell and deliver it. Recheck prices and update `incenseCheckedOn`.
- **Music:** add tracks using the address from the provider's own embed code (YouTube, Spotify, SoundCloud or Bandcamp). Nothing loads or plays until a visitor opens it.

Run `npm test` after editing.
