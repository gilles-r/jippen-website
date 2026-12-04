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
| Name, taglines, intro texts, email, socials, CV | `src/site.config.ts` |
| Engineering projects | `src/content/engineering/*.md` |
| Music projects | `src/content/music/*.md` |
| Images | `src/assets/` (any subfolder), referenced relatively from the Markdown |
| Link-preview images (WhatsApp/LinkedIn) | `public/og-default.png`, `og-engineering.png`, `og-music.png` (1200×630) |
| Colors per section | `--eng` / `--music` variables at the top of `src/styles/global.css` |

**Add a project:** copy an existing `.md` file and rename it. The file name becomes the URL
(`my-robot.md` → `/engineering/my-robot/`). Fill in the frontmatter at the top and write the
description below it. Field reference: `src/content.config.ts`.

- `employer: personal` shows a "Personal" badge; anything else is shown as the company name.
- `order: 1` controls position (lowest first).
- `draft: true` hides it from the live site (still visible in `npm run dev`).
- If a required field is missing or wrong, `npm run build` stops and tells you which file.

**Music embeds:** paste normal share links for Spotify, SoundCloud and YouTube. For Bandcamp,
use the `src="…"` URL from Bandcamp's *Share / Embed* dialog. Players only load when a
visitor clicks play.

**CV:** put the file at `public/cv.pdf` and set `cv: 'cv.pdf'` in `src/site.config.ts`.

## Deploying (GitHub Pages)

1. Create a GitHub repo (public), push this folder to the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
   The site appears at `https://<username>.github.io/<repo>/`.

## Custom domain

1. Buy the domain (e.g. Cloudflare Registrar, Porkbun).
2. Create `public/CNAME` containing just the domain, e.g. `example.com`, and push.
3. In **Settings → Pages → Custom domain**, enter the same domain.
4. At your DNS provider:
   - apex (`example.com`): `A` records → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (and optionally the `AAAA` records from GitHub's docs)
   - `www`: `CNAME` → `<username>.github.io`
5. Once the certificate is issued, tick **Enforce HTTPS**.

Base path and site URL are picked up automatically by the workflow, so no config change is needed.
