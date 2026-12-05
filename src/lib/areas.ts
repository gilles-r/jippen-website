/** The 7 skill areas: filter options on the engineering page and Toolbox headings in About. Order = display order. */
export const AREAS = [
  'Electronics',
  'Embedded',
  'Design & 3D printing',
  'Vision & optics',
  'Automation & test',
  'Software',
  'Process & tooling',
] as const;

export type Area = (typeof AREAS)[number];
