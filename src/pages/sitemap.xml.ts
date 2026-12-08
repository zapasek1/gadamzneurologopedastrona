// Mapa strony dla Google, budowana automatycznie z treści (nowe podstrony z CMS trafiają tu same).
import terapie from '../content/terapie.json';
import wiedza from '../content/wiedza.json';

export function GET() {
  const site = 'https://gadam.edu.pl';
  const urls: [string, string, string][] = [
    ['/', 'monthly', '1.0'],
    ...terapie.strony.map((s) => [`/terapie/${s.slug}/`, 'monthly', '0.8'] as [string, string, string]),
    ['/wiedza/', 'monthly', '0.7'],
    ...wiedza.artykuly.map((a) => [`/wiedza/${a.slug}/`, 'yearly', '0.7'] as [string, string, string]),
    ['/aktualnosci/', 'weekly', '0.4'],
    ['/polityka-prywatnosci/', 'yearly', '0.2'],
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(([p, f, pr]) => `  <url><loc>${site}${p}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
