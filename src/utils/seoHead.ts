import { rahulProfile } from '../data/rahulData';
import {
  SITE_URL,
  comparisonGuide,
  comparisonVsPage,
  industryPlaybooks,
  servicePlaybooks,
} from '../data/seoPlaybooksData';
import { masterclassCourse, servicePackages } from '../data/growthServicesAndCoursesData';
import { seoArticles } from '../data/seoArticlesData';

export interface ResolvedSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType?: string;
  ogImage?: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/media/rahul-avatar-600.jpg`;

function absUrl(p: string): string {
  const clean = p.replace(/^\.?\/+/, '');
  return `${SITE_URL}/${clean}`;
}

const personEntity = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: rahulProfile.fullName,
  alternateName: ['RahulAdsFixer', 'Rahul Ads Fixer', '@RahulAdsFixer'],
  jobTitle: 'Meta Ads Specialist & Ad Compliance Fixer',
  url: SITE_URL,
  sameAs: ['https://www.instagram.com/rahuladsfixer/'],
  image: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#person-image`,
    url: DEFAULT_OG_IMAGE,
    width: 600,
    height: 600,
  },
  email: rahulProfile.email,
  telephone: rahulProfile.phone,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9540-136-589',
    email: rahulProfile.email,
    contactType: 'sales',
    url: rahulProfile.whatsappUrl,
    availableLanguage: ['English', 'Hindi'],
  },
  knowsAbout: [
    'Meta Ads',
    'Facebook Ads Management',
    'Instagram Ads Management',
    'Google Ads Management',
    'Digital Marketing',
    'Performance Marketing',
    'Facebook Advertising Compliance',
    'Rejected Meta Ad Approval',
    'Disabled Meta Ad Account Recovery',
    'Disabled Business Manager Recovery',
    'Server-Side Meta CAPI',
    'Meta Conversions API event_id Deduplication',
    'Event Match Quality (EMQ) Optimization',
    'Razorpay, Stripe, Cashfree & Shopify CAPI Webhooks',
    'UPI Closed-Tab Purchase Attribution',
    'Edge Bot Filtering & Click-Fraud Shielding',
    'Lead Generation Meta Ads',
    'Sales Generation Meta Ads',
    'WhatsApp Lead Automation & CRM Sync',
    'Mobile CRO Landing Page Design',
    'Hinglish UGC Ad Creative Scripting',
    'E-Commerce & D2C ROAS Scaling',
    'Advantage+, CBO & ABO Campaign Scaling',
    'Nutra & Supplements Advertising',
    'Ayurvedic & Herbal Marketing (ASCI/AYUSH Aligned)',
    'Sexual Wellness & Intimate Retail D2C Ads',
    'Medical & Healthcare Clinic Lead Generation',
    'Doctors & Local Clinic Appointment Funnels',
    'Skincare & Derma D2C Meta Ads',
    'Beauty & Cosmetics Product Meta Ads',
    'Stock Market, Trading & Webinar Lead Generation',
    'iGaming & Skill Gaming User Acquisition',
    'CBD & Hemp Digital Marketing',
    'Bitcoin, Crypto & Web3 Lead Generation',
    'Digital E-Books Meta Ads',
    'Real Estate High-Ticket Lead Generation',
    'B2B Brand Building & Company Marketing',
    'Meta Ads Course in Hindi & English',
    'Website Edge Cloaking Architecture',
  ],
};

const websiteEntity = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'RahulAdsFixer',
  alternateName: ['Rahul Ads Fixer', 'Rahul Mishra · RahulAdsFixer'],
  url: `${SITE_URL}/`,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#service` },
};

const areaServedEntities = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Place', name: 'Europe' },
];

const professionalServiceEntity = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: 'RahulAdsFixer — Meta Ads Compliance, Recovery & SEO Consultancy',
  alternateName: ['Rahul Ads Fixer', 'RahulAdsFixer Agency'],
  url: SITE_URL,
  sameAs: ['https://www.instagram.com/rahuladsfixer/'],
  image: DEFAULT_OG_IMAGE,
  priceRange: '₹999 - ₹21,000 / $12 - $249',
  telephone: rahulProfile.phone,
  email: rahulProfile.email,
  areaServed: areaServedEntities,
  founder: { '@id': `${SITE_URL}/#person` },
  provider: { '@id': `${SITE_URL}/#person` },
};

export function resolveRouteMeta(pathname: string): ResolvedSeoMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/') {
    return {
      title: 'RahulAdsFixer — Meta Ads Agency, Compliance & SEO Services',
      description:
        'RahulAdsFixer by Rahul Mishra: Meta Ads management, rejected ad fixes, disabled account recovery, Server CAPI & regulated-industry SEO in IN, US & EU.',
      canonical: `${SITE_URL}/`,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          websiteEntity,
          professionalServiceEntity,
          personEntity,
          {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: 'RahulAdsFixer — Meta Ads Agency, Compliance & SEO Services',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#service` },
            datePublished: '2026-12-21T00:00:00Z',
            dateModified: '2026-12-25T00:00:00Z',
          },
        ],
      },
    };
  }

  if (clean === '/services') {
    return {
      title: 'Meta Ads Lead & Sales Services India | RahulAdsFixer',
      description:
        'Lead Gen (₹16K) & Sales Gen (₹21K) Meta Ads services in India with Server CAPI, CRO funnels, Hinglish creatives & compliance audits.',
      canonical: `${SITE_URL}/services`,
      ogImage: `${SITE_URL}/media/proof/roas-345k-dashboard.webp`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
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
                provider: { '@id': `${SITE_URL}/#service` },
                offers: [
                  {
                    '@type': 'Offer',
                    priceCurrency: 'INR',
                    price: p.priceInr.replace(/[^0-9]/g, ''),
                    availability: 'https://schema.org/InStock',
                    url: `${SITE_URL}/services/${p.slug}`,
                  },
                  {
                    '@type': 'Offer',
                    priceCurrency: 'USD',
                    price: p.priceUsd.replace(/[^0-9]/g, ''),
                    availability: 'https://schema.org/InStock',
                    url: `${SITE_URL}/services/${p.slug}`,
                  },
                ],
              },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
            ],
          },
        ],
      },
    };
  }

  const matchedPkg = servicePackages.find((p) => clean === `/services/${p.slug}`);
  if (matchedPkg) {
    const isLead = matchedPkg.slug === 'sales-leads';
    return {
      title: isLead
        ? 'Lead Generation Meta Ads India (₹16,000) | RahulAdsFixer'
        : 'Sales Generation Meta Ads Service (₹21,000) | RahulAdsFixer',
      description: isLead
        ? 'Done-for-you Lead Generation Meta Ads service India (₹16,000/$189). Includes Server CAPI setup, 180 Forms, CRO lead pages & WhatsApp CRM sync.'
        : 'Sales Generation Meta Ads & Server CAPI setup (₹21,000/$249). Razorpay & Shopify Purchase webhooks, CRO storefronts & Hinglish UGC ads.',
      canonical: `${SITE_URL}/services/${matchedPkg.slug}`,
      ogImage: isLead
        ? `${SITE_URL}/media/proof/eu-leads-256.webp`
        : `${SITE_URL}/media/proof/roas-345k-dashboard.webp`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          professionalServiceEntity,
          {
            '@type': 'Service',
            name: `${matchedPkg.name} Meta Ads Service`,
            serviceType: matchedPkg.name,
            description: matchedPkg.summary,
            url: `${SITE_URL}/services/${matchedPkg.slug}`,
            areaServed: areaServedEntities,
            provider: { '@id': `${SITE_URL}/#service` },
            offers: [
              {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: matchedPkg.priceInr.replace(/[^0-9]/g, ''),
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/services/${matchedPkg.slug}`,
                seller: { '@id': `${SITE_URL}/#person` },
              },
              {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: matchedPkg.priceUsd.replace(/[^0-9]/g, ''),
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/services/${matchedPkg.slug}`,
                seller: { '@id': `${SITE_URL}/#person` },
              },
            ],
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

  if (clean === '/courses' || clean === '/courses/meta-ads-mastery-bootcamp') {
    const isDetail = clean === '/courses/meta-ads-mastery-bootcamp';
    return {
      title: isDetail
        ? 'Facebook Ads Mastery Bootcamp India (₹999) | RahulAdsFixer'
        : 'Meta Ads Course in Hindi & English (₹999) | RahulAdsFixer',
      description: isDetail
        ? 'Full 10-module syllabus for our ₹999 Meta Ads course in Hindi & English: ad approvals, Server CAPI, lead generation & safe scaling.'
        : '6-hour Meta Ads course in Hindi & English (₹999): ad approvals, Server CAPI, Lead & Sales Generation across 10 modules. Lifetime access.',
      canonical: `${SITE_URL}${clean}`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'Course',
            name: masterclassCourse.fullTitle,
            description: masterclassCourse.fullDescription,
            url: `${SITE_URL}${clean}`,
            inLanguage: ['en', 'hi'],
            timeRequired: 'PT6H',
            educationalLevel: 'Beginner to Advanced',
            provider: { '@id': `${SITE_URL}/#person` },
            teaches: masterclassCourse.topicPills.map((t) => t.label),
            hasCourseInstance: [
              {
                '@type': 'CourseInstance',
                courseMode: 'Online',
                courseWorkload: 'PT6H',
                inLanguage: ['en', 'hi'],
                instructor: { '@id': `${SITE_URL}/#person` },
              },
            ],
            syllabusSections: masterclassCourse.modules.map((m) => ({
              '@type': 'Syllabus',
              name: `Module ${m.number}: ${m.title}`,
              description: m.lessons.join(' | '),
              timeRequired: `PT${m.duration.replace(/[^0-9]/g, '')}M`,
            })),
            offers: [
              {
                '@type': 'Offer',
                category: 'Paid',
                priceCurrency: 'INR',
                price: '999',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}${clean}`,
              },
              {
                '@type': 'Offer',
                category: 'Paid',
                priceCurrency: 'USD',
                price: '12',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}${clean}`,
              },
            ],
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: isDetail
              ? [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
                  { '@type': 'ListItem', position: 3, name: 'Full Syllabus', item: `${SITE_URL}/courses/meta-ads-mastery-bootcamp` },
                ]
              : [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
                ],
          },
        ],
      },
    };
  }

  if (clean === '/blog') {
    return {
      title: 'Meta Ads Blog & Technical Guides | RahulAdsFixer',
      description:
        'Meta Ads guides by Rahul Mishra (@RahulAdsFixer) on rejected ad fixes, disabled account recovery, Server CAPI & Hindi Meta Ads.',
      canonical: `${SITE_URL}/blog`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'Blog',
            name: 'RahulAdsFixer Meta Ads Blog',
            url: `${SITE_URL}/blog`,
            author: { '@id': `${SITE_URL}/#person` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            ],
          },
        ],
      },
    };
  }

  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '');
    const art = seoArticles.find((a) => a.slug === slug);
    if (art) {
      return {
        title: art.titleTag,
        description: art.metaDescription,
        canonical: `${SITE_URL}/blog/${art.slug}`,
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            websiteEntity,
            {
              '@type': 'Article',
              headline: art.h1,
              description: art.metaDescription,
              image: DEFAULT_OG_IMAGE,
              author: { '@id': `${SITE_URL}/#person` },
              publisher: { '@id': `${SITE_URL}/#person` },
              mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${art.slug}` },
              datePublished: art.publishedDate,
              dateModified: art.updatedDate,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: art.h1, item: `${SITE_URL}/blog/${art.slug}` },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean === '/privacy' || clean === '/terms' || clean === '/refund-policy') {
    const label =
      clean === '/privacy'
        ? 'Privacy Policy'
        : clean === '/terms'
        ? 'Terms & Conditions'
        : 'Refund & Cancellation Policy';
    return {
      title: `${label} | RahulAdsFixer`,
      description: `${label} for Rahul Mishra (@RahulAdsFixer) — https://rahuladsfixer.online.`,
      canonical: `${SITE_URL}${clean}`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'WebPage',
            name: label,
            url: `${SITE_URL}${clean}`,
          },
        ],
      },
    };
  }

  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    const srv = servicePlaybooks.find((s) => s.slug === slug);
    if (srv) {
      const relCs = rahulProfile.caseStudies.find((c) => c.id === srv.relatedCaseStudyId);
      return {
        title:
          srv.slug === 'disabled-ad-account-recovery'
            ? 'Disabled Meta Ad Account Recovery India | RahulAdsFixer'
            : srv.slug === 'meta-rejected-ad-approval'
            ? 'Rejected Meta Ads Approval Fix Service | RahulAdsFixer'
            : srv.titleTag,
        description: srv.metaDescription,
        canonical: `${SITE_URL}/services/${srv.slug}`,
        ogImage: relCs ? absUrl(relCs.coverImage) : DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            websiteEntity,
            {
              '@type': 'Service',
              name: srv.h1,
              serviceType: srv.h1,
              description: srv.metaDescription,
              url: `${SITE_URL}/services/${srv.slug}`,
              provider: { '@id': `${SITE_URL}/#service` },
              areaServed: areaServedEntities,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
                { '@type': 'ListItem', position: 3, name: srv.h1, item: `${SITE_URL}/services/${srv.slug}` },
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
      const relCs = rahulProfile.caseStudies.find((c) => c.id === ind.relatedCaseStudyId);
      return {
        title: ind.titleTag.includes('RahulAdsFixer')
          ? ind.titleTag
          : `${ind.titleTag.slice(0, 44)} | RahulAdsFixer`,
        description: ind.metaDescription,
        canonical: `${SITE_URL}/industries/${ind.slug}`,
        ogImage: relCs ? absUrl(relCs.coverImage) : DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            websiteEntity,
            {
              '@type': 'Service',
              name: ind.h1,
              serviceType: `${ind.name} Meta Ads Management`,
              description: ind.metaDescription,
              url: `${SITE_URL}/industries/${ind.slug}`,
              provider: { '@id': `${SITE_URL}/#service` },
              areaServed: areaServedEntities,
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
      const coverAbs = absUrl(cs.coverImage);
      return {
        title: `${cs.name.slice(0, 42)} | RahulAdsFixer`,
        description: cs.description.slice(0, 155),
        canonical: `${SITE_URL}/case-studies/${cs.id}`,
        ogType: 'article',
        ogImage: coverAbs,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personEntity,
            websiteEntity,
            {
              '@type': 'Article',
              headline: cs.name,
              description: cs.description,
              image: coverAbs,
              author: { '@id': `${SITE_URL}/#person` },
              publisher: { '@id': `${SITE_URL}/#person` },
              mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/case-studies/${cs.id}` },
              articleSection: cs.year,
              keywords: cs.tags.join(', '),
              datePublished: '2026-12-21',
              dateModified: '2026-12-24',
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
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'Article',
            headline: comparisonGuide.h1,
            description: comparisonGuide.metaDescription,
            image: DEFAULT_OG_IMAGE,
            author: { '@id': `${SITE_URL}/#person` },
            publisher: { '@id': `${SITE_URL}/#person` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/guides/${comparisonGuide.slug}` },
            datePublished: '2026-12-23',
            dateModified: comparisonGuide.updatedDate,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Compliance Checklist Guide', item: `${SITE_URL}/guides/${comparisonGuide.slug}` },
            ],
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
      ogType: 'article',
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'Article',
            headline: comparisonVsPage.h1,
            description: comparisonVsPage.metaDescription,
            image: DEFAULT_OG_IMAGE,
            author: { '@id': `${SITE_URL}/#person` },
            publisher: { '@id': `${SITE_URL}/#person` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/compare/${comparisonVsPage.slug}` },
            datePublished: '2026-12-23',
            dateModified: comparisonVsPage.updatedDate,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Specialist vs Generic Buyer', item: `${SITE_URL}/compare/${comparisonVsPage.slug}` },
            ],
          },
        ],
      },
    };
  }

  if (clean === '/tools/meta-ad-policy-checker') {
    return {
      title: 'Free Meta Ad Policy Risk Checker | RahulAdsFixer',
      description:
        'Scan your Facebook & Instagram ad headlines and primary text for Meta rejection triggers before launching. Built by Rahul Mishra (RahulAdsFixer).',
      canonical: `${SITE_URL}/tools/meta-ad-policy-checker`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'WebApplication',
            name: 'Meta Ad Copy Policy Risk Checker',
            url: `${SITE_URL}/tools/meta-ad-policy-checker`,
            description:
              'Pre-flight scanner checking ad headlines and primary text for Meta policy rejection triggers across restricted and commercial niches.',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            browserRequirements: 'Requires JavaScript',
            isAccessibleForFree: true,
            creator: { '@id': `${SITE_URL}/#person` },
            publisher: { '@id': `${SITE_URL}/#person` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Meta Ad Policy Risk Checker', item: `${SITE_URL}/tools/meta-ad-policy-checker` },
            ],
          },
        ],
      },
    };
  }

  if (clean === '/tools/roas-scaling-calculator') {
    return {
      title: 'Meta Ads ROAS & Safe Scaling Calculator | RahulAdsFixer',
      description:
        'Calculate break-even ROAS, maximum allowable CPA, and ban-safe daily budget scaling tiers for Meta Ads campaigns by Rahul Mishra.',
      canonical: `${SITE_URL}/tools/roas-scaling-calculator`,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity,
          websiteEntity,
          {
            '@type': 'WebApplication',
            name: 'ROAS & Safe Meta Ads Budget Scaling Calculator',
            url: `${SITE_URL}/tools/roas-scaling-calculator`,
            description:
              'Unit-economic calculator computing break-even ROAS, target profit ROAS, max CPA, and ban-safe +20% daily Meta Ads budget caps.',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            browserRequirements: 'Requires JavaScript',
            isAccessibleForFree: true,
            creator: { '@id': `${SITE_URL}/#person` },
            publisher: { '@id': `${SITE_URL}/#person` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'ROAS Scaling Calculator', item: `${SITE_URL}/tools/roas-scaling-calculator` },
            ],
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
  const imgUrl = meta.ogImage || DEFAULT_OG_IMAGE;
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
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'RahulAdsFixer · Meta Ads & SEO Consultancy');
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType || 'website');
  setMeta('meta[property="og:image"]', 'property', 'og:image', imgUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imgUrl);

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
