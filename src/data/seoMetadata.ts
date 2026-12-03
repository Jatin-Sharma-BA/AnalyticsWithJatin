import { PageRoute } from '../types';
import { SERVICES_DATA } from './servicesData';
import { CASE_STUDIES_DATA } from './caseStudiesData';

export const SITE_URL = 'https://analyticswithjatin.ai.studio';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/consulting_strategy_hero_1793334166830.jpg`;

export interface RouteMatch {
  page: PageRoute;
  slug?: string;
  canonicalPath: string;
}

export interface PageSeoMeta {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
}

export function normalizePathname(rawPathname: string): string {
  const withoutQueryOrHash = rawPathname.split(/[?#]/)[0] || '/';
  if (withoutQueryOrHash === '/' || withoutQueryOrHash === '') {
    return '/';
  }
  const trimmed = withoutQueryOrHash.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function getRoutePath(page: PageRoute, slug?: string): string {
  switch (page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'services':
      return '/services';
    case 'service-detail':
      return slug ? `/services/${slug}` : '/services';
    case 'for-startups':
      return '/for-startups';
    case 'for-growing-businesses':
      return '/for-growing-businesses';
    case 'portfolio':
      return '/portfolio';
    case 'case-study-detail':
      return slug ? `/portfolio/${slug}` : '/portfolio';
    case 'contact':
      return '/contact';
    case 'not-found':
      return '/404';
    default:
      return '/';
  }
}

export function resolveRouteFromPath(rawPathname: string): RouteMatch {
  const path = normalizePathname(rawPathname);

  if (path === '/') {
    return { page: 'home', canonicalPath: '/' };
  }
  if (path === '/about') {
    return { page: 'about', canonicalPath: '/about' };
  }
  if (path === '/contact') {
    return { page: 'contact', canonicalPath: '/contact' };
  }
  if (path === '/for-startups') {
    return { page: 'for-startups', canonicalPath: '/for-startups' };
  }
  if (path === '/for-growing-businesses') {
    return { page: 'for-growing-businesses', canonicalPath: '/for-growing-businesses' };
  }
  if (path === '/services') {
    return { page: 'services', canonicalPath: '/services' };
  }
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length);
    const service = SERVICES_DATA.find((s) => s.slug === slug);
    if (service) {
      return { page: 'service-detail', slug: service.slug, canonicalPath: `/services/${service.slug}` };
    }
    return { page: 'not-found', canonicalPath: path };
  }
  if (path === '/portfolio' || path === '/case-studies') {
    return { page: 'portfolio', canonicalPath: '/portfolio' };
  }
  if (path.startsWith('/portfolio/') || path.startsWith('/case-studies/')) {
    const slug = path.replace(/^\/(portfolio|case-studies)\//, '');
    const caseStudy = CASE_STUDIES_DATA.find((c) => c.slug === slug || c.id === slug);
    if (caseStudy) {
      return { page: 'case-study-detail', slug: caseStudy.slug, canonicalPath: `/portfolio/${caseStudy.slug}` };
    }
    return { page: 'not-found', canonicalPath: path };
  }

  return { page: 'not-found', canonicalPath: path };
}

export function isKnownRoutePath(rawPathname: string): boolean {
  const path = normalizePathname(rawPathname);
  if (
    path === '/' ||
    path === '/about' ||
    path === '/contact' ||
    path === '/for-startups' ||
    path === '/for-growing-businesses' ||
    path === '/services' ||
    path === '/portfolio' ||
    path === '/case-studies'
  ) {
    return true;
  }
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length);
    return SERVICES_DATA.some((s) => s.slug === slug);
  }
  if (path.startsWith('/portfolio/') || path.startsWith('/case-studies/')) {
    const slug = path.replace(/^\/(portfolio|case-studies)\//, '');
    return CASE_STUDIES_DATA.some((c) => c.slug === slug || c.id === slug);
  }
  return false;
}

const STATIC_PAGE_SEO: Record<string, { title: string; description: string; ogType?: 'website' | 'article' }> = {
  '/': {
    title: 'Analytics with Jatin | Strategy & Analytics Consultancy',
    description:
      'Business strategy, market research, and analytics consulting for startups and growing businesses. Turn insights into practical decisions.',
  },
  '/about': {
    title: 'About Jatin Sharma | Strategy & Analytics Consultant',
    description:
      'Meet Jatin Sharma, an independent consultant helping startups and growing businesses make better decisions with strategy and analytics.',
  },
  '/contact': {
    title: 'Contact & Book Consultation | Analytics with Jatin',
    description:
      'Book a 30-minute strategy or analytics consultation with Jatin Sharma. Confidential scoping for startups and growing businesses worldwide.',
  },
  '/portfolio': {
    title: 'Case Studies & Portfolio | Analytics with Jatin',
    description:
      'Explore 16 business strategy, market research, and analytics case studies across healthcare, e-commerce, FMCG, manufacturing, and startups.',
  },
  '/for-startups': {
    title: 'Startup Strategy & Validation | Analytics with Jatin',
    description:
      'Idea validation, business models, financial feasibility, and go-to-market planning for early-stage startup founders reducing venture risk.',
  },
  '/for-growing-businesses': {
    title: 'Analytics & Scaling Advisory | Analytics with Jatin',
    description:
      'Executive Power BI dashboards, SOP engineering, and scale-up advisory helping established businesses fix bottlenecks and grow profitably.',
  },
  '/services': {
    title: '12 Strategy & Analytics Services | Analytics with Jatin',
    description:
      'Browse all 12 consulting services covering startup validation, market research, financial modeling, SQL/BI dashboards, and founder advisory.',
  },
};

const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  'startup-idea-validation': {
    title: 'Startup Idea Validation Service | Analytics with Jatin',
    description:
      'De-risk your startup concept with TAM sizing, competitor analysis, and commercial viability testing before committing capital or engineering.',
  },
  'market-research-competitive-analysis': {
    title: 'Market Research & Competitor Analysis | AWJ Advisory',
    description:
      'Structured industry intelligence, buyer segmentation, and competitor benchmarking matrices to guide market entry and strategic positioning.',
  },
  'business-model-pricing-strategy': {
    title: 'Business Model & Pricing Strategy | Analytics with Jatin',
    description:
      'Design profitable revenue models, tiered pricing, and unit economics frameworks aligned with high-margin customer segments and scale.',
  },
  'zero-to-one-business-planning': {
    title: 'Zero-to-One Business Planning | Analytics with Jatin',
    description:
      'Convert early business concepts into structured 0-to-1 launch plans, BRDs, vendor workflows, and phase-gate operational execution roadmaps.',
  },
  'go-to-market-strategy': {
    title: 'Go-to-Market Strategy Consulting | Analytics with Jatin',
    description:
      'Build focused market-entry playbooks covering beachhead targeting, buyer messaging, channel selection, and launch funnel metrics.',
  },
  'data-driven-marketing-analytics': {
    title: 'Data-Driven Marketing & Ads Analytics | AWJ Consulting',
    description:
      'Audit Meta and Google ad spend, fix attribution double-counting, lower CAC, and maximize blended ROAS with cohort performance analytics.',
  },
  'business-analytics-dashboards': {
    title: 'Business Analytics & BI Dashboards | Analytics with Jatin',
    description:
      'Turn fragmented ERP, CRM, and spreadsheet records into automated SQL data models and interactive Power BI or Tableau executive dashboards.',
  },
  'business-operations-process-improvement': {
    title: 'Business Operations & Process SOPs | Analytics with Jatin',
    description:
      'Identify workflow bottlenecks, reduce rework, and implement practical Standard Operating Procedures and RACI accountability frameworks.',
  },
  'growth-scale-up-advisory': {
    title: 'Growth & Scale-Up Advisory | Analytics with Jatin',
    description:
      'Evaluate expansion opportunities, retention cohorts, and operational capacity to scale growing businesses without eroding unit margins.',
  },
  'ongoing-founder-advisory': {
    title: 'Ongoing Founder Advisory | Analytics with Jatin',
    description:
      'Recurring strategic sparring, quarterly milestone reviews, and data-grounded decision support for startup founders and business owners.',
  },
  'financial-feasibility-financial-modelling': {
    title: 'Financial Feasibility & Modeling | Analytics with Jatin',
    description:
      'Stress-test business viability with unit economics, cash runway forecasts, break-even analysis, and multi-scenario financial models.',
  },
  'sales-strategy-revenue-optimisation': {
    title: 'Sales Strategy & Revenue Growth | Analytics with Jatin',
    description:
      'Diagnose pipeline bottlenecks, refine ICP qualification scoring, and strengthen revenue conversion across B2B and B2C sales funnels.',
  },
};

const CASE_STUDY_SEO: Record<string, { title: string; description: string }> = {
  'hospital-performance-readmission-analytics': {
    title: 'Hospital Readmission Analytics Study | Analytics with Jatin',
    description:
      'Diagnostic analysis of 100,000+ inpatient records identifying 30-day readmission predictors, LOS bottlenecks, and Power BI care dashboards.',
  },
  'nykaa-brand-perception-market-analysis': {
    title: 'Nykaa Brand & Beauty Market Analysis | Analytics with Jatin',
    description:
      'Market intelligence audit of Nykaa brand positioning, 15,000+ consumer sentiment signals, private label margins, and quick-commerce threats.',
  },
  'regional-sales-performance-analytics': {
    title: 'Regional Sales & Margin Modeling | Analytics with Jatin',
    description:
      'Multi-region sales analytics across 45,000+ orders uncovering freight margin leakage, dealer credit drag, and territory profitability.',
  },
  'amazon-fresh-business-analytics': {
    title: 'Amazon Fresh Basket Analytics Study | Analytics with Jatin',
    description:
      'Quick-commerce grocery analytics evaluating basket affinity, AOV thresholds, delivery slot utilization, and order contribution margins.',
  },
  'digital-marketing-campaign-analytics': {
    title: 'Digital Marketing Attribution Study | Analytics with Jatin',
    description:
      'Cross-channel Meta and Google Ads attribution audit eliminating branded search waste and improving true blended ROAS from 2.1x to 2.8x.',
  },
  'digital-presence-conversion-audit': {
    title: 'Digital Presence & Conversion Audit | Analytics with Jatin',
    description:
      'Technical SEO, page speed, and funnel conversion audit diagnosing mobile bounce rates and simplifying enterprise lead capture workflows.',
  },
  'sugar-cosmetics-instagram-analytics': {
    title: 'Sugar Cosmetics Instagram Analytics | Analytics with Jatin',
    description:
      'Content performance study of 1,200+ Instagram reels comparing creative formats, micro-influencer ROI, and purchase-intent engagement.',
  },
  'zomato-order-restaurant-analytics': {
    title: 'Zomato Order & Kitchen Analytics | Analytics with Jatin',
    description:
      'Operational study of 50,000+ food delivery orders modeling kitchen prep time delays, menu complexity, and cloud kitchen profitability.',
  },
  'pvc-electrical-wire-business-process-transformation': {
    title: 'PVC Wire B2B Process Transformation | Analytics with Jatin',
    description:
      'Manufacturing transformation shifting a PVC wire business from open-market B2C sales to structured B2B builder and contractor operations.',
  },
  'polkraft-analytics-political-technology-analysis': {
    title: 'Polkraft Political Tech Analysis | Analytics with Jatin',
    description:
      'Business analysis and BRD specification translating constituency research and campaign coordination into structured CRM portal workflows.',
  },
  'the-kollektor-event-operations-process-planning': {
    title: 'The Kollektor Operations Planning | Analytics with Jatin',
    description:
      'Operational requirements breakdown and 30-day execution roadmap structured for The Kollektor luxury retail and collectibles venture.',
  },
  'pu-copper-mineral-water-gtm-strategy': {
    title: 'PU Copper Mineral Water GTM Strategy | Analytics with Jatin',
    description:
      'Market research, hospitality private-label pricing, and export feasibility strategy developed for PU Copper packaged drinking water.',
  },
  'delhi-comic-con-retail-operations-planning': {
    title: 'Delhi Comic-Con Retail Ops Planning | Analytics with Jatin',
    description:
      'Commercial stall economics, break-even modeling, and retail inventory planning for a proposed Delhi Comic-Con 2026 event booth.',
  },
  'refynd-labs-freight-forwarding-business-research': {
    title: 'Refynd Labs Freight Tech Research | Analytics with Jatin',
    description:
      'Freight-forwarding industry research, competitor benchmarking, and BRD requirements analysis for an international logistics platform.',
  },
  'ivy-and-prime-international-events-operations': {
    title: 'Ivy & Prime Event Ops Experience | Analytics with Jatin',
    description:
      'Professional engagement supporting international event coordination, stakeholder communication, and operational process documentation.',
  },
  'the-cinnamon-kitchen-growth-advisory': {
    title: 'The Cinnamon Kitchen Growth Study | Analytics with Jatin',
    description:
      'FMCG growth advisory evaluating SKU contribution margins, shelf-life packaging, and modern trade expansion for The Cinnamon Kitchen.',
  },
};

export function getPageSeoMeta(rawPathname: string): PageSeoMeta {
  const match = resolveRouteFromPath(rawPathname);
  const path = match.canonicalPath;

  if (match.page === 'not-found') {
    return {
      path,
      canonicalUrl: '',
      title: 'Page Not Found (404) | Analytics with Jatin',
      description:
        'The requested page could not be found on Analytics with Jatin. Browse our strategy services, case studies, or book a consultation.',
      ogType: 'website',
    };
  }

  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  if (match.page === 'service-detail' && match.slug) {
    const custom = SERVICE_SEO[match.slug];
    if (custom) {
      return {
        path,
        canonicalUrl,
        title: custom.title,
        description: custom.description,
        ogType: 'website',
      };
    }
  }

  if (match.page === 'case-study-detail' && match.slug) {
    const custom = CASE_STUDY_SEO[match.slug];
    if (custom) {
      return {
        path,
        canonicalUrl,
        title: custom.title,
        description: custom.description,
        ogType: 'article',
      };
    }
  }

  const staticMeta = STATIC_PAGE_SEO[path] || STATIC_PAGE_SEO['/'];
  return {
    path,
    canonicalUrl,
    title: staticMeta.title,
    description: staticMeta.description,
    ogType: staticMeta.ogType || 'website',
  };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/about',
    '/contact',
    '/portfolio',
    '/for-startups',
    '/for-growing-businesses',
    '/services',
    ...SERVICES_DATA.map((s) => `/services/${s.slug}`),
    ...CASE_STUDIES_DATA.map((c) => `/portfolio/${c.slug}`),
  ];
}
