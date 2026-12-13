import { getPublishedProperties } from '@/lib/publishedProperties.server';
import { directusPropertyImages } from '@/lib/directusProperties';
import { propertyPath, SITE_URL } from '@/lib/propertySeo';

export const revalidate = 300;

// This Next.js version drops image extensions from its generated sitemap.
const escapeXml = (url: string) => url.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const properties = await getPublishedProperties();
  const entries = properties.map(property => {
    const cover = directusPropertyImages(property)[0];
    if (!cover) return '';
    return `<url><loc>${escapeXml(SITE_URL + propertyPath(property))}</loc><image:image><image:loc>${escapeXml(cover.img)}</image:loc></image:image></url>`;
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries, '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
