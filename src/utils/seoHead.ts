import { rahulProfile } from '../data/rahulData';
import {
  SITE_URL,
  comparisonGuide,
  comparisonVsPage,
  industryPlaybooks,
  servicePlaybooks,
} from '../data/seoPlaybooksData';
import { masterclassCourse, servicePackages } from '../data/growthServicesAndCoursesData';

export interface ResolvedSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType?: string;
  jsonLd: Record<string, unknown>;
}

const personEntity = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: rahulProfile.fullName,
  alternateName: rahulProfile.brandHandle,
  jobTitle: 'Meta Ads Specialist & Ad Compliance Fixer',
  url: SITE_URL,
  image: `${SITE_URL}/media/rahul-portrait.webp`,
  email: rahulProfile.email,
  telephone: rahulProfile.phone,
  knowsAbout: [
    'Meta Ads',
    'Facebook Advertising Compliance',
    'Rejected Ad Approval',
    'Disabled Ad Account Recovery',
    'Nutra Advertising',
    'Ayurvedic Marketing',
    'iGaming User Acquisition',
    'CBD & Hemp Digital Marketing',
    'Crypto & Stock Market Lead Generation',
    'B2B Brand Building',
  ],
};

const professionalServiceEntity = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: 'RahulAdsFixer — Meta Ads Compliance & Performance Scaling',
  url: SITE_URL,
  image: `${SITE_URL}/media/rahul-portrait.webp`,
  telephone: rahulProfile.phone,
  email: rahulProfile.email,
  areaServed: ['US', 'EU', 'IN', 'Global'],
  provider: { '@id': `${SITE_URL}/#person` },
};

export function resolveRouteMeta(pathname: string): ResolvedSeoMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/') {
    return {
      title: 'Rahul Mishra (RahulAdsFixer) | Meta Ads Specialist',
      description:
        'Get Meta-rejected ads approved & scale restricted or D2C campaigns safely. 12,537 FTDs @ $7.24 CPA & 15.51x ROAS across USD, EUR & INR.',
      canonical: `${SITE_URL}/`,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          professionalServiceEntity,
          { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'RahulAdsFixer', url: `${SITE_URL}/` },
        ],
      },
    };
  }

  if (clean === '/services') {
    return {
      title: 'Growth Services — Lead & Sales Generation | RahulAdsFixer',
      description:
        'Two all-inclusive growth services: Lead Generation (₹16,000/$189) and Sales Generation (₹21,000/$249). Managed Meta & Google Ads, Server CAPI, CRO funnels & compliance.',
      canonical: `${SITE_URL}/services`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          professionalServiceEntity,
          {
            '@type': 'ItemList',
            name: 'RahulAdsFixer Growth Services',
            url: `${SITE_URL}/services`,
            itemListElement: servicePackages.map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Service',
                name: p.name,
                description: p.summary,
                url: `${SITE_URL}/services/${p.slug}`,
                provider: { '@id': `${SITE_URL}/#person` },
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'INR',
                  price: p.priceInr.replace(/[^0-9]/g, ''),
                },
              },
            })),
          },
        ],
      },
    };
  }

  const matchedPkg = servicePackages.find((p) => clean === `/services/${p.slug}`);
  if (matchedPkg) {
    return {
      title: `${matchedPkg.name} Service (${matchedPkg.priceInr} / ${matchedPkg.priceUsd}) | RahulAdsFixer`,
      description: matchedPkg.summary.slice(0, 158),
      canonical: `${SITE_URL}/services/${matchedPkg.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'Service',
            name: matchedPkg.name,
            description: matchedPkg.summary,
            url: `${SITE_URL}/services/${matchedPkg.slug}`,
            provider: { '@id': `${SITE_URL}/#person` },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: matchedPkg.priceInr.replace(/[^0-9]/g, ''),
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
              { '@type': 'ListItem', position: 3, name: matchedPkg.name, item: `${SITE_URL}/services/${matchedPkg.slug}` },
            ],
          },
        ],
      },
    };
  }

  if (clean === '/courses') {
    return {
      title: 'Advertising Masterclass (₹999 English & Hindi) | RahulAdsFixer',
      description: masterclassCourse.heroSubtitle,
      canonical: `${SITE_URL}/courses`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'Course',
            name: masterclassCourse.fullTitle,
            description: masterclassCourse.fullDescription,
            url: `${SITE_URL}/courses`,
            provider: { '@id': `${SITE_URL}/#person` },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: '999',
            },
          },
        ],
      },
    };
  }

  if (clean === '/courses/meta-ads-mastery-bootcamp') {
    return {
      title: 'Full 10-Module Masterclass Syllabus (₹999) | RahulAdsFixer',
      description: masterclassCourse.fullDescription.slice(0, 158),
      canonical: `${SITE_URL}/courses/meta-ads-mastery-bootcamp`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'Course',
            name: masterclassCourse.fullTitle,
            description: masterclassCourse.fullDescription,
            url: `${SITE_URL}/courses/meta-ads-mastery-bootcamp`,
            provider: { '@id': `${SITE_URL}/#person` },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: '999',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
              { '@type': 'ListItem', position: 3, name: 'Full Syllabus', item: `${SITE_URL}/courses/meta-ads-mastery-bootcamp` },
            ],
          },
        ],
      },
    };
  }

  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    const srv = servicePlaybooks.find((s) => s.slug === slug);
    if (srv) {
      return {
        title: srv.titleTag,
        description: srv.metaDescription,
        canonical: `${SITE_URL}/services/${srv.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            {
              '@type': 'Service',
              name: srv.h1,
              description: srv.metaDescription,
              url: `${SITE_URL}/services/${srv.slug}`,
              provider: { '@id': `${SITE_URL}/#person` },
              areaServed: ['US', 'EU', 'IN', 'Global'],
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/${srv.slug}` },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean.startsWith('/industries/')) {
    const slug = clean.replace('/industries/', '');
    const ind = industryPlaybooks.find((i) => i.slug === slug);
    if (ind) {
      return {
        title: ind.titleTag,
        description: ind.metaDescription,
        canonical: `${SITE_URL}/industries/${ind.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            {
              '@type': 'Service',
              name: ind.h1,
              description: ind.metaDescription,
              url: `${SITE_URL}/industries/${ind.slug}`,
              provider: { '@id': `${SITE_URL}/#person` },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: ind.name, item: `${SITE_URL}/industries/${ind.slug}` },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean.startsWith('/case-studies/')) {
    const id = clean.replace('/case-studies/', '');
    const cs = rahulProfile.caseStudies.find((c) => c.id === id);
    if (cs) {
      return {
        title: `${cs.name.slice(0, 42)} | RahulAdsFixer`,
        description: cs.description.slice(0, 158),
        canonical: `${SITE_URL}/case-studies/${cs.id}`,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            {
              '@type': 'Article',
              headline: cs.name,
              description: cs.description,
              image: `${SITE_URL}/${cs.coverImage.replace(/^\.\//, '')}`,
              author: { '@id': `${SITE_URL}/#person` },
              datePublished: '2026-12-21',
              dateModified: '2026-12-23',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: cs.name, item: `${SITE_URL}/case-studies/${cs.id}` },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean === `/guides/${comparisonGuide.slug}`) {
    return {
      title: comparisonGuide.titleTag,
      description: comparisonGuide.metaDescription,
      canonical: `${SITE_URL}/guides/${comparisonGuide.slug}`,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'Article',
            headline: comparisonGuide.h1,
            description: comparisonGuide.metaDescription,
            author: { '@id': `${SITE_URL}/#person` },
            datePublished: '2026-12-23',
            dateModified: comparisonGuide.updatedDate,
          },
        ],
      },
    };
  }

  if (clean === `/compare/${comparisonVsPage.slug}`) {
    return {
      title: comparisonVsPage.titleTag,
      description: comparisonVsPage.metaDescription,
      canonical: `${SITE_URL}/compare/${comparisonVsPage.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [personEntity],
      },
    };
  }

  if (clean === '/tools/meta-ad-policy-checker') {
    return {
      title: 'Free Meta Ad Policy Risk Checker | RahulAdsFixer',
      description:
        'Scan your Facebook & Instagram ad headlines and primary text for Meta rejection triggers before launching. Built by RahulAdsFixer.',
      canonical: `${SITE_URL}/tools/meta-ad-policy-checker`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'WebApplication',
            name: 'Meta Ad Copy Policy Risk Checker',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
        ],
      },
    };
  }

  if (clean === '/tools/roas-scaling-calculator') {
    return {
      title: 'Meta Ads ROAS & Safe Scaling Calculator | RahulAdsFixer',
      description:
        'Calculate break-even ROAS, maximum allowable CPA, and ban-safe daily budget scaling tiers for Meta Ads campaigns.',
      canonical: `${SITE_URL}/tools/roas-scaling-calculator`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          {
            '@type': 'WebApplication',
            name: 'ROAS & Safe Meta Ads Budget Scaling Calculator',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
        ],
      },
    };
  }

  return resolveRouteMeta('/');
}

export function applyDocumentSeo(pathname: string): void {
  if (typeof document === 'undefined') return;
  const meta = resolveRouteMeta(pathname);
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType || 'website');

  let canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement('link');
    canon.setAttribute('rel', 'canonical');
    document.head.appendChild(canon);
  }
  canon.setAttribute('href', meta.canonical);

  let script = document.getElementById('rm-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'rm-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}
