import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.url() });

const engineering = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/engineering' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().describe('One or two sentences shown on the card.'),
      /** Company name, or "personal" for a personal project. */
      employer: z.string().default('personal'),
      period: z.coerce.string().describe('Free text, e.g. "2022 – 2024" or "Spring 2023".'),
      role: z.string().optional(),
      skills: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      links: z.array(link).default([]),
      /** Lower numbers come first. Projects without order are sorted after, newest file first. */
      order: z.number().optional(),
      draft: z.boolean().default(false),
    }),
});

const embed = z.object({
  platform: z.enum(['spotify', 'soundcloud', 'youtube', 'bandcamp']),
  /** Normal share URL (Spotify/SoundCloud/YouTube). For Bandcamp paste the iframe "src" from Bandcamp's Share/Embed dialog. */
  url: z.url(),
  title: z.string().optional(),
  /** Optional player height in px (ignored for YouTube, which is 16:9). */
  height: z.number().optional(),
});

const music = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/music' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** e.g. "Album", "EP", "Single", "Live", "Production", "Soundtrack" */
      type: z.string(),
      /** Artist/band name this was released under. */
      artist: z.string().optional(),
      date: z.coerce.string().describe('Free text, e.g. "2023" or "March 2024".'),
      role: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      embeds: z.array(embed).default([]),
      links: z.array(link).default([]),
      order: z.number().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { engineering, music };
