# Portfolio

Personal site and printable résumé, built with Astro 5 + Tailwind 4. Fully static.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

- `src/site.config.ts` — name, tagline, links, headline figures, section order, experience types and filters, skills.
- `src/content/` — one markdown file per entry, validated by `src/content.config.ts`:
  - `experience/` — every role, technical or not (`type: engineering | research | leadership | volunteering | other`)
  - `projects/` — a project whose file has a body gets a case-study page at `/work/<file-name>`
  - `research/`, `education/`
- `src/styles/global.css` — design tokens (colours, fonts). A re-theme is a change there only.
- `/resume` — printable CV generated from the same content ("Download PDF" → Save as PDF).

## Common edits

- **Add a role** (incl. non-technical): copy a file in `src/content/experience/`, set `type`, `order`.
- **Hide something**: `draft: true` in its front matter.
- **Add a new kind of section** (e.g. Writing, Awards): add a collection in `content.config.ts`, a component in
  `src/components/sections/`, register it in `src/pages/index.astro`, and add a line to `sections` in `site.config.ts`.

Dates marked `# TODO` in content files are placeholders to confirm.
