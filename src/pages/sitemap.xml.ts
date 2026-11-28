import type { APIRoute } from 'astro';

const SITE = 'https://altera-lab.ru';

const CANONICAL_PATHS = [
  '/',
  '/about-us/attestat-akkreditatsii',
  '/about-us/rukovodstvo-laboratorii',
  '/about-us/rukovodstvo-laboratorii/irisova-yuliya-ivanovna',
  '/about-us/rukovodstvo-laboratorii/bilyalova-regina-renatovna',
  '/about-us/rukovodstvo-laboratorii/garaeva-gulnara-radikovna',
  '/uslugi',
  '/forma-zayavki',
  '/zhaloby',
  '/otzyvy',
  '/politika-obrabotki-personalnykh-dannykh',
  '/soglasie-na-obrabotku-pd',
];

export const GET: APIRoute = () => {
  const urls = CANONICAL_PATHS.map(
    (path) => `  <url>\n    <loc>${SITE}${path}</loc>\n  </url>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
