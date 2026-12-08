/**
 * Site-wide settings. Everything that is "about the site" lives here;
 * everything that is "an entry" (a role, a project, a degree) lives in src/content/.
 */

export const profile = {
  name: 'Ahmad Jan',
  role: 'Software Engineer',
  location: 'Islamabad, Pakistan',
  tagline:
    'I build backend systems and AI pipelines for Markaz, a YC-backed e-commerce marketplace used by millions.',
  availability: 'Open to new opportunities', // set to '' to hide
  email: 'ahmadjan3729@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ahmadjan223' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmadjan223' },
  ],
};

/** Headline figures shown under the intro. Keep to 3–4. */
export const ledger = [
  { value: 'YC', label: 'backed marketplace' },
  { value: 'Millions', label: 'of users served' },
  { value: '10×', label: 'faster image translation than paid APIs' },
  { value: '$1.2k', label: 'monthly infra cost cut' },
];

/**
 * Home page sections, in display order. The sidebar index and the page body are
 * both generated from this list: reorder, rename or disable a section here.
 * Adding a new kind of section = one component in src/components/sections/
 * registered in src/pages/index.astro, plus one line here.
 */
export const sections = [
  { id: 'about', title: 'About', enabled: true },
  { id: 'experience', title: 'Experience', enabled: true },
  { id: 'work', title: 'Selected Work', enabled: true },
  { id: 'research', title: 'Research', enabled: true },
  { id: 'education', title: 'Education', enabled: true },
  { id: 'contact', title: 'Contact', enabled: true },
] as const;

/** Every allowed experience `type`. Add a new one here to use it in content. */
export const EXPERIENCE_TYPES = [
  'engineering',
  'research',
  'leadership',
  'volunteering',
  'other',
] as const;
export type ExperienceType = (typeof EXPERIENCE_TYPES)[number];

export const experienceTypeLabels: Record<ExperienceType, string> = {
  engineering: 'Engineering',
  research: 'Research',
  leadership: 'Leadership',
  volunteering: 'Volunteering',
  other: 'Other',
};

/** Filter tabs above the experience list. Empty `types` = show everything. */
export const experienceFilters: { label: string; types: ExperienceType[] }[] = [
  { label: 'All', types: [] },
  { label: 'Engineering', types: ['engineering', 'research'] },
  { label: 'Leadership & Community', types: ['leadership', 'volunteering', 'other'] },
];

/** Grouped skills, used on the résumé page. */
export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Dart'] },
  { group: 'Backend', items: ['FastAPI', 'Node.js', 'Express', 'Flask', 'Celery', 'Microservices'] },
  { group: 'Frontend & Mobile', items: ['React', 'Next.js', 'React Native', 'Flutter'] },
  { group: 'Data', items: ['MySQL', 'MongoDB', 'Redis', 'Firebase', 'SQLite'] },
  { group: 'AI / ML', items: ['LLM workflows', 'OCR', 'Computer vision', 'YOLO', 'ViT', 'Quantized LLMs'] },
  { group: 'Cloud', items: ['AWS', 'GCP', 'Azure', 'DigitalOcean', 'Cloudflare', 'Nginx'] },
];
