// Generated at build time so the domain is set in one place: astro.config.mjs.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `# All crawlers are welcome, AI answer engines included (context.md section 11).
User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap-index.xml', site).href}
`,
  );
