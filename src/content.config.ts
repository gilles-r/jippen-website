import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.url() });

const engineering = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/engineering' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** One or two short sentences, shown on the card. */
        summary: z.string(),
        /** Company name, or "personal" for a personal project. */
        employer: z.string().default('personal'),
        /** Free text, e.g. "2022 – 2024" or 2025. */
        period: z.coerce.string().optional(),
        role: z.string().optional(),
        skills: z.array(z.string()).default([]),
        /** Optional. Without a cover the card shows a typographic panel. */
        cover: image().optional(),
        coverAlt: z.string().optional(),
        gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
        links: z.array(link).default([]),
        /** Lower numbers come first. */
        order: z.number().optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || d.coverAlt, { message: 'coverAlt is required when cover is set', path: ['coverAlt'] }),
});

const embed = z.object({
  platform: z.enum(['spotify', 'soundcloud', 'youtube', 'bandcamp']),
  /** Normal share URL (Spotify/SoundCloud/YouTube). For Bandcamp paste the iframe "src" from Bandcamp's Share/Embed dialog. */
  url: z.url(),
  title: z.string().optional(),
  /** Optional player height in px (ignored for YouTube, which is 16:9). */
  height: z.number().optional(),
});

/** Music "acts": bands, solo projects and channels. */
const music = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/music' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** e.g. "Solo project", "Band", "Channel" */
        kind: z.string(),
        genre: z.string(),
        role: z.string().optional(),
        status: z.enum(['active', 'past']).default('active'),
        summary: z.string(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Crop of the square thumbnail (CSS object-position), e.g. "center 20%". */
        coverPosition: z.string().optional(),
        /** Photo credit, shown under the image. */
        credit: z.string().optional(),
        /** Wide header image for the detail view. */
        banner: image().optional(),
        embeds: z.array(embed).default([]),
        links: z.array(link).default([]),
        order: z.number().optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || d.coverAlt, { message: 'coverAlt is required when cover is set', path: ['coverAlt'] }),
});

export const collections = { engineering, music };
