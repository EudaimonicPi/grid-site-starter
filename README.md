# Grid Site Starter

A copyable Next.js starter for building personalized 3×3 grid websites. It contains only the reusable interface and example content—no original-site data, Firebase setup, or credentials.

## Start locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build`, then serve the build with `npm start`.

## Personalize it

Edit `data/site.config.js`:

- Set `title` and `subtitle`.
- Update the `template` colors, fonts, aspect ratio, and grid dimensions.
- Update the nine `cells` in the order you want them to appear. Each cell supports `id`, `title`, `color`, `description`, optional `image`, optional `links`, and optional `cardTitle` (the Roxane Somda card heading). Add a `cards` array to a cell to give its modal multiple cards; each card can set `cardTitle`, `description`, `image`, and `links`. The example gives Work Now two cards.
- Put your own images in `public/` and use paths such as `/images/about.jpg`.

Visitors choose a visual style when they first open the site: Giving-AI, OG style, or Roxane Somda. The Roxane Somda choice recreates the black canvas, pastel framed grid tiles, Amatic headings, and presentation-style detail cards. A style switcher remains available in the site header.

The reusable grid and interaction are in `app/page.js`; its presentation styles are in `app/page.module.css`. Most sites only need edits to the config and their images.

## Make your own repository

1. Copy the `starter-template` folder to a new directory, or create a GitHub repository from this folder.
2. If using GitHub, push the contents of this folder to a repository and enable **Template repository** in its repository settings. New sites can then be created with **Use this template**.
3. Replace the demo wording, links, and colors, then deploy the new repo (for example, on Vercel).

This starter is intentionally a Next.js app template rather than an npm package: each person's site gets its own copy of the infrastructure and can be customized independently. If you later want to centrally ship updates to every site, extract the renderer into a versioned package.
