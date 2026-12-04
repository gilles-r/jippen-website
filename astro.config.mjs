// @ts-check
import { defineConfig } from 'astro/config';
import process from 'node:process';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow
// (from actions/configure-pages), so the build adapts automatically:
//   - https://<user>.github.io/jippen-website/  -> base "/jippen-website"
//   - custom domain (after adding public/CNAME)  -> base "/"
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
});
