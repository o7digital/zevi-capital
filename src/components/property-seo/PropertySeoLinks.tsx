import Link from 'next/link';
import type { DirectusProperty } from '@/lib/directusProperties';
import { CATALOG_PATH, propertyGeographicLinks, propertyPath, relatedCatalogLinks, similarListings, propertyGeography, serializeSeoJson, SITE_URL, type PropertyCatalog } from '@/lib/propertySeo';
import styles from './PropertyCatalog.module.css';

type Props = { property: DirectusProperty; catalogs: Map<string, PropertyCatalog> };

export default function PropertySeoLinks({ property, catalogs }: Props) {
  const links = property.cover_image ? propertyGeographicLinks(property) : [];
  const related = property.cover_image ? relatedCatalogLinks(property, catalogs) : [];
  const geographic = links.filter(link => !link.path.includes('/tipo/'));
  const breadcrumbs = [{ label: 'Inicio', path: '/' }, { label: 'Propiedades en México', path: CATALOG_PATH }, ...geographic, { label: property.title || 'Propiedad', path: propertyPath(property) }];
  const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((link, index) => ({ '@type': 'ListItem', position: index + 1, name: link.label, item: SITE_URL + link.path })) };
  return (
    <div className={styles.propertyLinks}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSeoJson(schema) }} />
      <nav aria-label="Explorar propiedades relacionadas" className={styles.tags}>
        <Link href={CATALOG_PATH}>Propiedades en México</Link>
        {[...links, ...related].map(link => <Link key={link.path} href={link.path}>{link.label}</Link>)}
      </nav>
    </div>
  );
}

export function SimilarProperties({ property, catalogs }: Props) {
  const listings = similarListings(property, catalogs.get(CATALOG_PATH)?.properties || []);
  if (!listings.length) return null;
  return (
    <section className={styles.recommendations} aria-labelledby="related-listings">
      <h2 id="related-listings">Inmuebles similares en {propertyGeography(property).state}</h2>
      <ul>
        {listings.map(item => <li key={item.id}><Link href={propertyPath(item)}>{item.title}</Link></li>)}
      </ul>
    </section>
  );
}
