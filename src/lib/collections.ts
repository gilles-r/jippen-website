import { getCollection } from 'astro:content';

/** Non-draft entries, sorted by `order` (ascending), then by id. */
export async function getSorted<C extends 'engineering' | 'music'>(name: C) {
  const entries = await getCollection(name, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => {
    const oa = a.data.order ?? Infinity;
    const ob = b.data.order ?? Infinity;
    return oa === ob ? a.id.localeCompare(b.id) : oa - ob;
  });
}

/** Display IDs like ENG-01 / MUS-03, by position in the sorted list. */
export const displayId = (prefix: string, index: number) => `${prefix}-${String(index + 1).padStart(2, '0')}`;

export const isPersonal = (employer: string) => employer.trim().toLowerCase() === 'personal';
export const employerLabel = (employer: string) => (isPersonal(employer) ? 'Personal' : employer);
