import type { Property } from '../types/realEstate';

export interface PageSeoMetadata {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(meta: PageSeoMetadata): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${meta.path}`;
  const fullImage = meta.ogImage
    ? meta.ogImage.startsWith('http')
      ? meta.ogImage
      : `${origin}${meta.ogImage}`
    : `${origin}/src/assets/images/hero_beletati_architecture_1795105628388.jpg`;

  document.title = meta.title;
  upsertCanonical(canonicalUrl);

  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType || 'website');
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', fullImage);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', fullImage);

  const dynamicSchemaId = 'belettati-route-schema';
  const existingScript = document.getElementById(dynamicSchemaId);
  if (meta.jsonLd) {
    const script = existingScript || document.createElement('script');
    script.id = dynamicSchemaId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(meta.jsonLd);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
}

export function buildPropertySchema(property: Property, url: string): Record<string, unknown> {
  let resolvedImage = property.coverImage;
  if (!resolvedImage.startsWith('http')) {
    try {
      resolvedImage = `${new URL(url).origin}${resolvedImage}`;
    } catch {
      // mantém caminho relativo se origin não estiver disponível
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.name,
    description: property.seo.description,
    url,
    image: resolvedImage,
    category: property.propertyType,
    seller: {
      '@type': 'RealEstateAgent',
      name: 'BELETTATI',
    },
    about: {
      '@type': 'Residence',
      name: property.name,
      address: {
        '@type': 'PostalAddress',
        addressRegion: property.location.region,
        addressCountry: 'BR',
      },
    },
  };
}
