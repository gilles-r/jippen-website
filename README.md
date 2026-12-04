# jippen-website

Personal portfolio: a landing page that splits into **Engineering** and **Music**.
Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # production build into dist/ (also validates all content)
npm run preview    # serve the built site
npm run check      # type-check
```

## Editing content

| What | Where |
| --- | --- |
| Name, taglines, About section, socials | `src/site.config.ts` |
| Engineering projects | `src/content/engineering/*.md` |
| Music projects (bands, solo, channels) | `src/content/music/*.md` |
| Images | `src/assets/` (referenced relatively from the Markdown) |
| Link-preview images | `public/og-default.png`, `og-engineering.png`, `og-music.png` (1200×630) |
| Colors (dark + light) | tokens at the top of `src/styles/global.css` |

**Add a project:** copy an existing `.md` file and rename it. The file name becomes the URL
(`my-robot.md` → `/engineering/my-robot/`). Field reference: `src/content.config.ts`.

- `employer: personal` shows a "Personal" tag; anything else is shown as the company name.
- `order: 1` controls position (lowest first). IDs like ENG-01 follow this order.
- `cover` is optional; without it the card shows a typographic panel. `coverAlt` is required with a cover.
- `draft: true` hides it from the live site (still visible in `npm run dev`).
- Keep `summary` to one or two short sentences; the body below the `---` is the detail text.

**Music:** each file is one act. `kind`, `genre`, `role`, `status: past`, `links`, optional
`credit` (photo credit), `banner` (wide header) and `embeds` (Spotify/SoundCloud/YouTube share links,
or the Bandcamp embed `src`). Players only load when a visitor clicks them.

**Theme:** follows the visitor's OS setting; the header button switches and remembers the choice.

## Deploying (GitHub Pages)

1. Create a GitHub repo (public), push this folder to the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
   The site appears at `https://<username>.github.io/<repo>/`.

## Custom domain

The site runs on **jippen.be** (registered at OVHcloud, DNS zone at OVH).

- DNS: apex `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
  `185.199.111.153`; `www` `CNAME` → `gilles-r.github.io.`; plus the GitHub domain-verification `TXT` record.
- GitHub: **Settings → Pages → Custom domain** = `jippen.be`, **Enforce HTTPS** on.
- No `CNAME` file: with a GitHub Actions deploy, the domain is set in the Pages settings only.
- Base path and site URL are picked up automatically by the workflow. After changing the
  domain, rebuild once (push or re-run the workflow) so links use the new base path.
