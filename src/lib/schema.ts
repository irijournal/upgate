import { SITE } from '../config/site';
import { absolute } from './url';
import { SERVICES } from '../data/services';

type Json = Record<string, unknown>;

export function orgGraph(site?: URL): Json[] {
  const home = absolute('', site);
  const sameAs = Object.values(SITE.socials).filter(Boolean);
  return [
    {
      '@type': 'Organization',
      '@id': `${home}#org`,
      name: SITE.legalName,
      url: home,
      email: SITE.email,
      logo: absolute('icon-512.png', site),
      description: SITE.description,
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${home}#studio`,
      name: SITE.name,
      url: home,
      image: absolute('og/home.jpg', site),
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      description: SITE.description,
      slogan: SITE.tagline,
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, ...(SITE.phone ? { telephone: SITE.phone } : {}), availableLanguage: ['English', 'Hindi'] },
      knowsLanguage: ['en', 'hi'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Design & technology services',
        itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.seo.title, url: absolute(`services/${s.slug}/`, site) } })),
      },
      areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }],
      knowsAbout: [
        'Website design', 'Web development', 'Brand identity', 'E-commerce', 'Shopify', 'UI/UX design',
        'Custom business software', 'Booking systems', 'CRM development', 'Inventory and order management', 'Billing systems', 'Web applications', 'SaaS MVP development', 'AI chatbots', 'WhatsApp automation', '3D websites', 'GSAP', 'Three.js', 'SEO',
      ],
      parentOrganization: { '@id': `${home}#org` },
    },
    {
      '@type': 'WebSite',
      '@id': `${home}#website`,
      url: home,
      name: SITE.name,
      inLanguage: 'en-IN',
      publisher: { '@id': `${home}#org` },
    },
  ];
}

export function breadcrumbs(items: { name: string; path: string }[], site?: URL): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path, site),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(...nodes: (Json | Json[] | undefined | false)[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) };
}
