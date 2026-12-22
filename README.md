# Creative Suppliers website

The source for creativesuppliers.co: a React and Vite site, plus The Fork's static pages in `public/the-fork/`. It runs on Cloudflare Workers. Pushing to `main` deploys the live site.

If you are a coding agent, start with [AGENTS.md](AGENTS.md).

## Run it

1. `npm install`
2. `npm run dev`, then open the address it prints.

`npm run build` checks the types and writes the site to `dist`.

## Change the content

- **Home page offer:** the `OFFER` block at the top of `src/Landing.tsx`.
- **Current projects:** the `CURRENT` list in `src/Media.tsx`.
- **Past credits:** `src/data/projects.ts`. Only entries with `featured: true` are shown.
- **Journal:** copy a post in `src/data/posts.ts` and change the words. The newest date shows first.
- **Talent:** `talentProfiles` in `src/App.tsx`. The roster stays hidden while it is empty.
- **The Fork:** the HTML pages in `public/the-fork/`.

Only publish names and photos with the person's written consent, and a parent's for anyone under 18.
