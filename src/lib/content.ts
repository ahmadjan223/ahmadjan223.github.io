// Typed, sorted, draft-free accessors for every collection — pages and
// components read content only through these.
import { getCollection, type CollectionEntry } from 'astro:content';

type Key = 'experience' | 'projects' | 'education' | 'research';

async function published<K extends Key>(key: K): Promise<CollectionEntry<K>[]> {
  const items = (await getCollection(key)) as CollectionEntry<K>[];
  return items
    .filter((item) => !item.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
}

export const getExperience = () => published('experience');
export const getProjects = () => published('projects');
export const getEducation = () => published('education');
export const getResearch = () => published('research');

/** A project gets a case-study page only when its file has a body. */
export const hasCaseStudy = (project: CollectionEntry<'projects'>) =>
  Boolean(project.body?.trim());
