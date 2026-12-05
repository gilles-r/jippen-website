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
    tagline: 'Engineer, maker, tinkerer.',
  },

  music: {
    title: 'Music',
    door: 'Guitar, synthwave and heavy metal.',
    heading: 'Jippen Rocks',
    tagline: 'Guitarist and songwriter.',
  },

  lab: {
    title: 'Lab',
    door: 'Small apps I built: practice tools and sound toys.',
    tagline: 'Small apps and tools, free to use in your browser.',
  },

  about: {
    quote: { text: 'I love it when a plan comes together.', by: 'Hannibal Smith' },
    traits: ['Maker', 'Science nerd', 'Hands-on', 'Curious', 'Self-improver', 'Self-expresser'],
    values: 'Fan of early prototyping, Agile ways of working and solid planning. I value teamwork, information sharing and good documentation.',
    /** Toolbox: one line per skill area (names must match src/lib/areas.ts). */
    toolbox: {
      'Electronics': ['KiCad', 'Soldering & rework (SMD, hot air)', 'Oscilloscope', 'Logic analyser (Saleae)', 'Multimeter & bench supply', 'Thermocouples & sensors', 'Wiring & cabinets (230 VAC)', 'QElectroTech', 'Vehicle power (12/24 V)'],
      'Embedded': ['C / C++', 'Arduino', 'Mbed', 'Propeller 2 (Spin2, PASM2)', 'ESP32', 'Raspberry Pi', 'MQTT', 'UART, I²C, SPI', 'DMX512 / RDM', 'CRMX', 'Modbus / CAN / RS-485'],
      'Design & 3D printing': ['Fusion 360', 'IP65 enclosure design', 'FDM printing', 'Bambu Lab (P1S, H2D)', 'Slicers (Bambu Studio, PrusaSlicer, Cura)', 'Printer farm management'],
      'Vision & optics': ['Industrial cameras (Basler, IDS)', 'Lens & lighting selection', 'Own lens calculator', 'OpenCV', '3D cameras (RealSense, Zivid, structured light)'],
      'Automation & test': ['TwinCAT / Beckhoff', 'LabVIEW'],
      'Software': ['Python', 'Git / GitHub', 'Linux / bash', 'HTML & CSS', 'SQL', 'MATLAB', 'Claude Code'],
      'Process & tooling': ['Odoo', 'Jira', 'Trello', 'Airtable', 'Confluence', 'draw.io', 'Microsoft 365'],
    } as Record<string, string[]>,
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
    { label: 'YouTube', url: 'https://www.youtube.com/@jippenrocks', section: 'music' },
  ] as Social[],
};
