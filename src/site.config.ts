// ─────────────────────────────────────────────────────────────
//  Site-wide settings: name, taglines, about text and links.
// ─────────────────────────────────────────────────────────────

type Social = { label: string; url: string; section: 'engineering' | 'music' | 'both' };

export const site = {
  brand: 'JIPPEN',
  name: 'Gilles Reuse',
  location: 'Antwerp, BE',
  description: 'Gilles Reuse: electronics engineer and guitarist from Antwerp.',

  engineering: {
    title: 'Engineering',
    door: 'Hardware, test automation and machine vision.',
    tagline: 'Electronics engineer. I build the hardware that lets other people test, measure and see.',
  },

  music: {
    title: 'Music',
    door: 'Guitar, synthwave and heavy metal.',
    heading: 'Jippen Rocks',
    tagline: 'Guitarist and songwriter. All my projects and links in one place.',
  },

  about: {
    quote: { text: 'I love it when a plan comes together.', by: 'Hannibal Smith' },
    traits: ['Maker', 'Science nerd', 'Hands-on', 'Curious', 'Self-improver', 'Self-expresser'],
    values: 'I value teamwork, information sharing and documentation.',
    career: [
      { period: '2026 – now', org: 'Lux Lumen', role: 'Software engineer' },
      { period: '2025 – 2026', org: 'Solution NV', role: 'Development & optimisation' },
      { period: '2021 – 2024', org: 'Robovision', role: 'Hardware engineer' },
      { period: '2015 – 2021', org: 'Daikin Europe', role: 'Development engineer' },
    ],
    education: [
      { period: '2013 – 2015', degree: 'Civil Engineer (MSc), Photonics', school: 'Ghent University', note: 'Great distinction' },
      { period: '2009 – 2013', degree: 'Industrial Engineer, Electronics/IT', school: 'KaHo Sint-Lieven', note: 'Greatest distinction' },
    ],
    languages: ['Dutch', 'English', 'French'],
    interests: ['Hobby electronics & 3D printing', 'Retro video games', 'Sci-fi novels', 'Fitness'],
  },

  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gilles-reuse-4aa60361/', section: 'engineering' },
    { label: 'Instagram', url: 'https://www.instagram.com/jippenrocks/', section: 'music' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@jippenrocks', section: 'music' },
  ] as Social[],
};
