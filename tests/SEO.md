# SEO checks

Run `npm run build && npm run test:seo` before publishing.

- The home has `pt-BR`, canonical URL and Person/Service JSON-LD in its initial HTML.
- Keep `index.html` home metadata in sync with `src/seo/routes.json` and `src/seo/professional.json`. The tests check this.
- `RouteMetadata` updates metadata on internal navigation and restores the home schema when returning from a form.
- The build's `postbuild` generates `/client-contact/index.html` and `/gerar-contrato/index.html` with static `noindex, follow`. This lets GitHub Pages serve the forms directly without the SPA 404 redirect.
- Leave these paths crawlable in robots.txt; otherwise crawlers may not see `noindex`. This is not authentication or access control.
- Only the home belongs in sitemap.xml. Do not invent a lastmod date or update it on every build.
- The JSON-LD records only confirmed public information. Do not add clinic addresses, ratings, registration claims or medical-business fields without verification. Structured data does not guarantee rich results or ranking.

The home body remains client-rendered React. Full prerendering/SSR and Google Search Console setup are separate tasks, not covered by these changes.
