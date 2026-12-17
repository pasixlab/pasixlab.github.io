# pasixLab

Website of pasixLab: data integration, AI, automation and security for SMEs in Brianza.

A single-page, bilingual static site built with [Astro](https://astro.build) and deployed to GitHub Pages at <https://pasixlab.com>.

| Language | URL    |
| :------- | :----- |
| Italian (default) | `/`    |
| English  | `/en/` |

## Project structure

```
/
├── .github/workflows/deploy.yml   # Builds and deploys to GitHub Pages on push to main
├── public/                        # Static assets (favicon, hero image, social image)
├── src/
│   ├── i18n/
│   │   └── content.ts             # All page copy, in Italian and English
│   ├── components/
│   │   └── Home.astro             # Page markup, styles and scripts (shared by both languages)
│   ├── layouts/
│   │   └── Layout.astro           # <head>, SEO/social meta tags, hreflang, global CSS variables
│   └── pages/
│       ├── index.astro            # Italian page  → /
│       └── en/index.astro         # English page  → /en/
├── astro.config.mjs               # Site URL and i18n settings
└── package.json
```

## Editing the content

All copy lives in [`src/i18n/content.ts`](src/i18n/content.ts), with one block per language (`it` and `en`). The two blocks share the same structure: when you change or add something in one language, make the same change in the other.

- `meta`: page title and description shown by Google and in social previews
- `tagline`, `subtagline`: hero text
- `story`: "Where we come from" timeline (`steps` labels and `paragraphs`, in the same order)
- `services`: service cards, numbered automatically
- `approach`: "How we work" principles
- `contact`: closing question and button label
- `nav`, `footer`, `photo`: small interface strings

The contact email is set in [`src/components/Home.astro`](src/components/Home.astro).

To add a language, add its code to `languages` and a matching block to `content` in `content.ts`, add it to `locales` in `astro.config.mjs`, and create `src/pages/<code>/index.astro` like the English one.

## Commands

Requires Node.js 22.23.4 or later and [pnpm](https://pnpm.io). Run from the project root:

| Command        | Action                                      |
| :------------- | :------------------------------------------ |
| `pnpm install` | Install dependencies                        |
| `pnpm dev`     | Start the dev server at `localhost:4321`    |
| `pnpm build`   | Build the production site to `./dist/`      |
| `pnpm preview` | Preview the production build locally        |

## Deployment

Every push to `main` runs the GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. It can also be started by hand from the repository's Actions tab.

## Credits

Hero photo by [Dan Otis](https://unsplash.com/@danotis) on [Unsplash](https://unsplash.com/photos/OYFHT4X5isg).
