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


## Reuse directory

The `/reuse` page is a plain list of reuse and exchange organisations with a type filter and search. The list lives in `src/data/reuse.ts`. Copy an object in the `reuseOrgs` array to add one. Details come from public pages, so check them before relying on them.
