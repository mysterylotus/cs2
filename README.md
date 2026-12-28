# Creative Suppliers Worksite

This is a fresh React and Vite version of the Creative Suppliers site. The homepage is the work index, the Talent page at `/talent` has a searchable roster layout with category filters, and the Impact page at `/impact` is a placeholder showcase for featured stars. Every project card opens an individual case study route such as `/work/bia-london`, `/work/harold-fry` or `/work/outernet-london`.

## Test layer

`cs2` is the test layer for `creativesuppliers.co`, not the live production site. Use it to trial layouts and content before anything moves across. The Impact and Talent pages are a first pass with placeholder profiles; do not treat their sample names, images or credits as approved talent.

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


## Talent roster and Impact stars

The `/talent` page includes sample profile cards to demonstrate the layout. The `/impact` page features five of those profiles as placeholder stars, marked with `star: true`. Replace the sample names, image URLs, agency credits and copy in `src/App.tsx` with approved talent content before publishing. The search and category filters work locally.

Both `/talent` and `/impact` use the blue `.theme-blue` palette; other pages keep the default paper and ink styling.
