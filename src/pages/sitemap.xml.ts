import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

const SITE = 'https://geaestudiocreativo.com';

// Pares ES/EN de cada página, con sus alternativas de idioma (hreflang).
const pairs: [string, string][] = [
	['/', '/en'],
	['/servicios', '/en/services'],
	['/proyectos', '/en/projects'],
	...projects.map((p): [string, string] => [`/proyectos/${p.slug}`, `/en/projects/${p.slug}`]),
	['/privacidad', '/en/privacidad']
];

const url = (path: string) => `${SITE}${path}`;

export const GET: APIRoute = () => {
	const entries = pairs
		.flatMap(([es, en]) =>
			[es, en].map(
				(loc) => `  <url>
    <loc>${url(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${url(es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/>
  </url>`
			)
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
