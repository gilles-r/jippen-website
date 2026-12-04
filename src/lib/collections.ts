import { getCollection, type CollectionKey } from 'astro:content';

/** Non-draft entries, sorted by `order` (ascending), then by id. */
export async function getSorted<C extends 'engineering' | 'music'>(name: C & CollectionKey) {
  const entries = await getCollection(name, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => {
    const oa = a.data.order ?? Infinity;
    const ob = b.data.order ?? Infinity;
    return oa === ob ? a.id.localeCompare(b.id) : oa - ob;
  });
}

export const isPersonal = (employer: string) => employer.trim().toLowerCase() === 'personal';
