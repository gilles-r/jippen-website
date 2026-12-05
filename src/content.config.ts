import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { AREAS } from './lib/areas';

const link = z.object({ label: z.string(), url: z.url() });
const galleryItem = (image: () => any) => z.object({ src: image(), alt: z.string(), caption: z.string().optional(), credit: z.string().optional() });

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
        /** What Gilles did. Leave out for personal projects. */
        role: z.string().optional(),
        /** The outcome in one line, ideally with a number. */
        result: z.string().optional(),
        /** Skill areas (the filter). One or more of the 7 names in src/lib/areas.ts. */
        areas: z.array(z.enum(AREAS)).min(1),
        /** Tools and languages used, shown as plain labels in the detail view. */
        tools: z.array(z.string()).default([]),
        /** Shown at the top of the engineering page; the rest sits behind "Show all". */
        featured: z.boolean().default(false),
        /** Optional. Without a cover the card shows a typographic panel. */
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Optional caption under the cover in the detail view (e.g. "Illustrative photo"). */
        coverCaption: z.string().optional(),
        gallery: z.array(galleryItem(image)).default([]),
        links: z.array(link).default([]),
        /** Lower numbers come first (featured projects always before the rest). */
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
        gallery: z.array(galleryItem(image)).default([]),
        embeds: z.array(embed).default([]),
        links: z.array(link).default([]),
        order: z.number().optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || d.coverAlt, { message: 'coverAlt is required when cover is set', path: ['coverAlt'] }),
});

/** Lab: small apps hosted in their own repos; the card links out to the live app. */
const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** e.g. "App", "Tool", "Game" */
      kind: z.string(),
      summary: z.string(),
      /** The live app. */
      url: z.url(),
      /** Public source repository (optional). */
      source: z.url().optional(),
      tech: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      order: z.number().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { engineering, music, lab };
