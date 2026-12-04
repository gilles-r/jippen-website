// ─────────────────────────────────────────────────────────────
//  Site-wide settings. Edit this file to change your name,
//  taglines, contact info and social links.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Your Name', // TODO
  description: 'Engineer and musician.', // TODO: used for search engines / link previews

  engineering: {
    title: 'Engineering',
    tagline: 'Projects, skills and the teams I built them with.', // TODO
    intro:
      'Short intro about you as an engineer: what you do, what you care about, what you are looking for. Two or three sentences.', // TODO
    // Put your CV at public/cv.pdf and set this to 'cv.pdf'. Leave null to hide the button.
    cv: null as string | null,
  },

  music: {
    title: 'Music',
    tagline: 'Releases, collaborations and live work.', // TODO
    intro:
      'Short intro about you as a musician: instruments, genres, bands, what you produce. Two or three sentences.', // TODO
  },

  email: 'you@example.com', // TODO

  // Remove any you don't use. Shown per section (engineering / music / both).
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-profile', section: 'engineering' },
    { label: 'GitHub', url: 'https://github.com/your-username', section: 'engineering' },
    { label: 'Spotify', url: 'https://open.spotify.com/artist/your-id', section: 'music' },
    { label: 'Instagram', url: 'https://instagram.com/your-handle', section: 'music' },
  ] as { label: string; url: string; section: 'engineering' | 'music' | 'both' }[],
};
