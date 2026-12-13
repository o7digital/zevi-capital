import type { DirectusProperty } from './directusProperties';

export const SITE_URL = 'https://www.zevicapital.com';
export const CATALOG_PATH = '/propiedades';
// An editorial guard for automatically generated collections, not a Google requirement.
export const MIN_INDEXABLE_COLLECTION_SIZE = 3;

const states = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Coahuila', 'Colima', 'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Estado de México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas', 'Ciudad de México'];
const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', uuml: 'ü', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', Ntilde: 'Ñ', Uuml: 'Ü', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', bull: '•', sup2: '²', iexcl: '¡', iquest: '¿', middot: '·', deg: '°', frac12: '½' };

export function propertyPlainText(value = ''): string {
  return value.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (match, entity: string) => {
      if (!entity.startsWith('#')) return entities[entity] ?? match;
      const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }).replace(/\s+/g, ' ').trim();
}

export function seoSlug(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const statesBySlug = new Map(states.map(name => [seoSlug(name), name]));
statesBySlug.set('cdmx', 'Ciudad de México');

export function propertyGeography(property: DirectusProperty) {
  const location = propertyPlainText(property.location || property.address || '');
  const parts = location.split(',').map(part => part.trim()).filter(Boolean);
  if (parts.length > 1 && seoSlug(parts[parts.length - 1]) === 'mexico') parts.pop();
  const statePart = parts[parts.length - 1] || '';
  const state = statesBySlug.get(seoSlug(statePart));
  if (!state) return { location, state: '', city: '', stateSlug: '', citySlug: '' };
  const city = parts.length > 1 ? parts[parts.length - 2] : state === 'Ciudad de México' ? state : '';
  return { location, state, city, stateSlug: seoSlug(state), citySlug: seoSlug(city) };
}

export function propertyTransactions(property: DirectusProperty): string[] {
  // The operation field takes precedence over old template tags such as FOR SALE.
  const explicit = propertyPlainText(property.operation_type || '');
  const text = seoSlug(explicit || [property.tag, property.listing_status].filter(Boolean).join(' '));
  const result: string[] = [];
  if (/(?:^|-)(?:preventa|venta|sale|sell)(?:-|$)/.test(text)) result.push('venta');
  if (/(?:^|-)(?:renta|rent|rental|alquiler)(?:-|$)/.test(text)) result.push('renta');
  return result;
}

export const seoPropertyTypes = [
  { slug: 'terrenos', label: 'Terrenos', pattern: /terreno|\bland\b|\blote/ },
  { slug: 'oficinas', label: 'Oficinas', pattern: /oficina|office/ },
  { slug: 'bodegas-y-naves-industriales', label: 'Bodegas y naves industriales', pattern: /bodega|nave|warehouse|desarrollo-industrial/ },
  { slug: 'locales-comerciales', label: 'Locales comerciales', pattern: /local|retail/ },
  { slug: 'casas-y-departamentos', label: 'Casas y departamentos', pattern: /casa|departamento|apartamento|residencial|residential|house|apartment|condo/ },
  { slug: 'edificios', label: 'Edificios', pattern: /edificio|building/ },
  { slug: 'centros-comerciales', label: 'Centros comerciales', pattern: /centro-comercial|shopping|mall/ },
  { slug: 'hoteles', label: 'Hoteles', pattern: /hotel/ },
] as const;

export function propertyTypes(property: DirectusProperty) {
  const explicit = propertyPlainText(property.property_type || '');
  const text = seoSlug(!explicit || seoSlug(explicit) === 'desarrollo' ? property.title || '' : explicit);
  return seoPropertyTypes.filter(type => type.pattern.test(text));
}

export function propertyPath(property: Pick<DirectusProperty, 'id'>) {
  return `/listing_details_01?id=${encodeURIComponent(String(property.id))}`;
}

export function propertySearchPhrases(property: DirectusProperty) {
  const geo = propertyGeography(property);
  const kind = propertyPlainText(property.property_type || '');
  if (!kind || !geo.state) return [];
  const operations = propertyTransactions(property);
  const places = [...new Set([geo.city && `${geo.city}, ${geo.state}`, geo.state].filter(Boolean))];
  return (operations.length ? operations : ['']).flatMap(operation => places.map(place => `${kind.toLowerCase()}${operation ? ` en ${operation}` : ''} en ${place}`));
}

export function propertySeo(property: DirectusProperty) {
  const geo = propertyGeography(property);
  const original = propertyPlainText(property.title || 'Propiedad');
  const kind = propertyPlainText(property.property_type || '');
  let title = original;
  if (kind && !seoSlug(title).includes(seoSlug(kind).split('-')[0])) title = `${kind}: ${title}`;
  if (geo.city && !seoSlug(title).includes(geo.citySlug)) title += ` en ${geo.city}`;
  if (geo.state && !seoSlug(title).includes(geo.stateSlug)) title += `, ${geo.state}`;
  title += ' | ZeVi Capital';
  const transactions = propertyTransactions(property).join(' y ');
  const fallback = `${kind || 'Propiedad'}${transactions ? ` en ${transactions}` : ''}${geo.location ? ` en ${geo.location}` : ''}. Consulta características, disponibilidad y asesoría con ZeVi Capital.`;
  const text = propertyPlainText(property.description || '') || fallback;
  // Keep the broker's wording. Prefer a complete sentence over a cut-off phrase.
  const lead = text.slice(0, 159);
  const end = Math.max(lead.lastIndexOf('. '), lead.lastIndexOf('! '), lead.lastIndexOf('? '));
  const description = text.length <= 160 ? text : end >= 87 ? lead.slice(0, end + 1)
    : lead.replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…';
  return { title, description, url: SITE_URL + propertyPath(property), searchPhrases: propertySearchPhrases(property) };
}

export type CatalogLink = { label: string; path: string; count?: number };
export type PropertyCatalog = {
  path: string;
  heading: string;
  description: string;
  summary: string;
  resultHeading: string;
  properties: DirectusProperty[];
  breadcrumbs: CatalogLink[];
  indexable: boolean;
};

const operations = ['renta', 'venta'] as const;
type Transaction = typeof operations[number];

function spanishList(labels: string[]) {
  return new Intl.ListFormat('es-MX', { type: 'conjunction' }).format(labels);
}

function frequentLabels(values: string[], limit = 3) {
  const counts = new Map<string, number>();
  for (const value of values) if (value) counts.set(value, (counts.get(value) || 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es-MX'))
    .slice(0, limit).map(([label]) => label);
}

function operationHeading(heading: string, operation: Transaction) {
  if (heading === 'Propiedades en venta y renta en México') return `Propiedades en ${operation} en México`;
  return heading.replace(' en ', ` en ${operation} en `).replace(' en Estado de México', ' en el Estado de México');
}

function catalogCopy(heading: string, items: DirectusProperty[], path: string) {
  const known = items.map(propertyTransactions);
  const counts = operations.map(op => ({ op, n: known.filter(values => values.includes(op)).length }));
  const exclusive = counts.find(({op}) => known.length > 0 && known.every(ops => ops.length === 1 && ops[0] === op));
  const isOperation = path.includes('/operacion/');
  const resultHeading = exclusive && !isOperation ? operationHeading(heading, exclusive.op) : heading;
  const count = items.length === 1 ? '1 anuncio' : `${items.length} anuncios`;
  const parts = counts.filter(x => x.n).map(x => `${x.n} en ${x.op}`);
  const split = parts.length && !exclusive && !isOperation ? ` (${spanishList(parts)})` : '';
  const places = items.map(propertyGeography);
  const areas = frequentLabels(places.map(({location, state, city}) => {
    if (!state) return '';
    if (!seoSlug(heading).includes(seoSlug(state))) return state;
    if (city && !seoSlug(heading).includes(seoSlug(city))) return city;
    const district = location.split(',')[0].trim();
    return city && district !== city && district !== state && !seoSlug(heading).includes(seoSlug(district)) ? district : '';
  }));
  const kinds = frequentLabels(items.flatMap(item => propertyTypes(item).map(type => type.label.toLowerCase())));
  const areaText = areas.length ? ` Hay opciones en ${spanishList(areas)}.` : '';
  const typeText = !path.includes('/tipo/') && kinds.length ? ` La selección incluye ${spanishList(kinds)}.` : '';
  const dual = !isOperation && known.some(ops => ops.length > 1) ? ' Un mismo inmueble puede ofrecerse en ambas modalidades.' : '';
  const summary = `${count} ${items.length === 1 ? 'publicado' : 'publicados'}${split}.` + dual + typeText + areaText;
  const base = `${resultHeading}. ${count}${split}.`;
  const extra = [areaText, typeText].find(text => text && base.length + text.length <= 160);
  return { resultHeading, summary, description: base + (extra || '') };
}

export function buildPropertyCatalogs(properties: DirectusProperty[]): Map<string, PropertyCatalog> {
  const catalogs = new Map<string, PropertyCatalog>();
  const geo = new Map(properties.map(p => [p, propertyGeography(p)]));
  const types = new Map(properties.map(p => [p, propertyTypes(p)]));
  const root: CatalogLink = { label: 'Propiedades en México', path: CATALOG_PATH };
  const add = (path: string, heading: string, items: DirectusProperty[], breadcrumbs: CatalogLink[], distinct = true) => {
    if (!items.length && path !== CATALOG_PATH) return;
    catalogs.set(path, { path, heading, ...catalogCopy(heading, items, path), properties: items, breadcrumbs, indexable: distinct && items.length >= MIN_INDEXABLE_COLLECTION_SIZE });
  };
  add(CATALOG_PATH, 'Propiedades en venta y renta en México', properties, [root]);
  for (const type of seoPropertyTypes) {
    const path = `${CATALOG_PATH}/tipo/${type.slug}`;
    add(path, `${type.label} en México`, properties.filter(p => types.get(p)?.some(t => t.slug === type.slug)), [root, { label: type.label, path }]);
  }
  for (const state of states) {
    const stateItems = properties.filter(p => geo.get(p)?.state === state);
    if (!stateItems.length) continue;
    const statePath = `${CATALOG_PATH}/${seoSlug(state)}`;
    const stateCrumbs = [root, { label: state, path: statePath }];
    add(statePath, `Propiedades en ${state}`, stateItems, stateCrumbs);
    const scopes = [{ path: statePath, label: state, items: stateItems, crumbs: stateCrumbs }];
    const cities = [...new Set(stateItems.map(p => geo.get(p)!.city).filter(Boolean))];
    for (const city of cities) {
      const path = `${statePath}/${seoSlug(city)}`;
      const items = stateItems.filter(p => geo.get(p)?.city === city);
      const crumbs = [...stateCrumbs, { label: city, path }];
      add(path, `Propiedades en ${city}, ${state}`, items, crumbs);
      scopes.push({ path, label: `${city}, ${state}`, items, crumbs });
    }
    for (const scope of scopes) for (const type of seoPropertyTypes) {
      const path = `${scope.path}/tipo/${type.slug}`;
      add(path, `${type.label} en ${scope.label}`, scope.items.filter(p => types.get(p)?.some(t => t.slug === type.slug)), [...scope.crumbs, { label: type.label, path }]);
    }
  }
  // Only split mixed national, state or nationwide type collections. Never
  // duplicate a market that already consists entirely of a single operation.
  const fingerprint = (items: DirectusProperty[]) => items.map(item => String(item.id)).sort().join(',');
  const seen = new Set([...catalogs.values()].map(group => fingerprint(group.properties)));
  for (const parent of [...catalogs.values()]) {
    if (parent.breadcrumbs.length > 2) continue;
    for (const op of operations) {
      const items = parent.properties.filter(p => propertyTransactions(p).includes(op));
      if (!items.length) continue;
      const other = op === 'renta' ? 'venta' : 'renta';
      // Keep a bookmarked URL usable if its inventory temporarily falls below
      // the publishing threshold. Omit it from navigation and the sitemap.
      const distinct = items.length >= MIN_INDEXABLE_COLLECTION_SIZE
        && parent.properties.length - items.length >= MIN_INDEXABLE_COLLECTION_SIZE
        && items.length / parent.properties.length <= 0.85
        && !seen.has(fingerprint(items))
        && parent.properties.filter(p => propertyTransactions(p).includes(other)).length >= MIN_INDEXABLE_COLLECTION_SIZE;
      const path = `${parent.path}/operacion/${op}`;
      add(path, operationHeading(parent.heading, op), items, [...parent.breadcrumbs, { label: op === 'renta' ? 'En renta' : 'En venta', path }], distinct);
      if (distinct) seen.add(fingerprint(items));
    }
  }
  return catalogs;
}

export function propertyGeographicLinks(property: DirectusProperty): CatalogLink[] {
  const geo = propertyGeography(property);
  const type = propertyTypes(property)[0];
  return [
    ...(type ? [{ label: type.label, path: `${CATALOG_PATH}/tipo/${type.slug}` }] : []),
    ...(geo.state ? [{ label: geo.state, path: `${CATALOG_PATH}/${geo.stateSlug}` }] : []),
    ...(geo.city ? [{ label: geo.city, path: `${CATALOG_PATH}/${geo.stateSlug}/${geo.citySlug}` }] : []),
  ];
}

export function catalogChildLinks(catalog: PropertyCatalog, catalogs: Map<string, PropertyCatalog>): CatalogLink[] {
  return [...catalogs.values()].filter(item => item.path !== catalog.path && (!item.path.includes('/operacion/') || item.indexable) && item.breadcrumbs[item.breadcrumbs.length - 2]?.path === catalog.path)
    .map(item => ({ label: item.breadcrumbs[item.breadcrumbs.length - 1].label, path: item.path, count: item.properties.length }));
}

// Prefer the narrowest useful local collection for a listing. Never link to a
// guessed combination or an unrelated operation.
export function relatedCatalogLinks(property: DirectusProperty, catalogs: Map<string, PropertyCatalog>): CatalogLink[] {
  const direct = new Set(propertyGeographicLinks(property).map(link => link.path));
  const found = [...catalogs.values()].filter(group => group.indexable && group.path !== CATALOG_PATH
    && !direct.has(group.path) && group.properties.some(item => String(item.id) === String(property.id)));
  const local = found.filter(group => group.path.includes('/tipo/') && !group.path.includes('/operacion/'))
    .sort((a, b) => b.breadcrumbs.length - a.breadcrumbs.length);
  const byOperation = propertyTransactions(property).map(op => found.filter(group => group.path.endsWith('/operacion/' + op))
    .sort((a, b) => a.properties.length - b.properties.length)[0]);
  return [...local.slice(0, 1), ...byOperation.filter(Boolean)].map(group => ({ label: group.resultHeading, path: group.path }));
}

export function similarListings(property: DirectusProperty, inventory: DirectusProperty[]): DirectusProperty[] {
  const geo = propertyGeography(property);
  const types = propertyTypes(property);
  const ops = propertyTransactions(property);
  if (!types.length || !geo.state || !ops.length) return [];
  return inventory.filter(candidate => String(property.id) !== String(candidate.id)
    && candidate.status === 'published' && candidate.cover_image && propertyGeography(candidate).state === geo.state
    && propertyTypes(candidate).some(kind => types.some(type => type.slug === kind.slug))
    && propertyTransactions(candidate).some(op => ops.includes(op)))
    .sort((a, b) => Number(propertyGeography(b).citySlug === geo.citySlug) - Number(propertyGeography(a).citySlug === geo.citySlug))
    .slice(0, 3);
}

export function serializeSeoJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function propertyListingSchema(property: DirectusProperty, images: string[]) {
  const seo = propertySeo(property);
  const geo = propertyGeography(property);
  const price = Number(property.price);
  const priceLabel = propertyPlainText(property.price_text || '');
  const numericPriceIsTotal = !/(?:por|per|\/)\s*m[²2]|desde|a partir de|por confirmar|consultar|aproximad|sujeto a|hasta|\d\s*[-–]\s*\$|metro cuadrado/i.test(priceLabel);
  const operations = propertyTransactions(property);
  const latitude = Number(property.latitude), longitude = Number(property.longitude);
  const hasCoordinates = property.latitude != null && property.longitude != null && String(property.latitude).trim() !== '' && String(property.longitude).trim() !== '' && Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
  return {
    '@context': 'https://schema.org', '@type': 'RealEstateListing', '@id': seo.url + '#listing', url: seo.url,
    name: propertyPlainText(property.title || ''), description: seo.description, inLanguage: 'es-MX', image: images,
    publisher: { '@id': SITE_URL + '/#organization' },
    about: { '@type': 'Place', name: propertyPlainText(property.title || ''), ...(geo.state ? { address: { '@type': 'PostalAddress', addressRegion: geo.state, ...(geo.city ? { addressLocality: geo.city } : {}), addressCountry: 'MX' } } : {}), ...(hasCoordinates ? { geo: { '@type': 'GeoCoordinates', latitude, longitude } } : {}) },
    ...(Number.isFinite(price) && price > 0 && numericPriceIsTotal && operations.length === 1 && /^[A-Z]{3}$/.test(property.currency || '') ? { offers: { '@type': 'Offer', price, priceCurrency: property.currency, businessFunction: operations[0] === 'renta' ? 'http://purl.org/goodrelations/v1#LeaseOut' : 'http://purl.org/goodrelations/v1#Sell', url: seo.url } } : {}),
  };
}
