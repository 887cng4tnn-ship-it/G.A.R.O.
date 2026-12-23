# G.A.R.O. — Goaltender Advancement & Representation Organization
Premium bilingual website for individual ice hockey goaltender development around Prague.

## Development
- `npm run build` — generates 16 static pages into `dist/`.
- `npm run dev` — builds and serves at localhost:4173.
- `npm test` — verifies generated pages, internal routes, image files and consultation flow markup.

No dependencies, no environment variables, no paid service required. Vercel deploys the `dist` directory using `vercel.json`.

## Content & branding
- `src/content.mjs`: Czech and English text, service definitions, approved contact address and Instagram.
- `scripts/build.mjs`: layouts and static routes.
- `public/styles.css`: visual system and responsive layout.
- `public/images/`: original AI-generated illustrative hockey photography, not portraits of the founder or actual client photographs, plus the selected GARO wordmark (concept 02).
- `public/images/founder-on-ice.jpg`: founder-supplied photograph in goaltending equipment, displayed in the GARO profile.

## Consultation requests
The contact form constructs a draft in the visitor's email application; it never sends or stores a request itself. A copy-message alternative is provided. Consultation times are confirmed individually by the recipient. No payment or booking system is present.

## Future admin / client area (intentionally deferred)
A real private admin and client portal requires authenticated server-side access and a persistent database. Do not collect athlete records with localStorage, expose credentials in client-side code or commit personal applicant data to this public repository. Plan role-based access, consent and data-handling rules with parents/guardians before enabling client records and video uploads.

## Deployment
Production is linked to Vercel. When the domain changes, update BASE in `src/content.mjs` for canonical URLs, alternates, social previews and sitemap.
