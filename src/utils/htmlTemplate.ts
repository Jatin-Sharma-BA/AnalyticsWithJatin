import { getPageSeoMeta } from '../data/seoMetadata';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildSeoHeadBlock(pathname: string): string {
  const seo = getPageSeoMeta(pathname);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);

  if (!seo.canonicalUrl) {
    return [
      `<!--head-seo-start-->`,
      `    <title>${title}</title>`,
      `    <meta name="description" content="${description}" />`,
      `    <meta property="og:type" content="${seo.ogType}" />`,
      `    <meta property="og:title" content="${title}" />`,
      `    <meta property="og:description" content="${description}" />`,
      `    <meta name="twitter:title" content="${title}" />`,
      `    <meta name="twitter:description" content="${description}" />`,
      `    <!--head-seo-end-->`,
    ].join('\n');
  }

  const canonicalUrl = escapeHtml(seo.canonicalUrl);

  return [
    `<!--head-seo-start-->`,
    `    <title>${title}</title>`,
    `    <meta name="description" content="${description}" />`,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <meta name="robots" content="index, follow" />`,
    `    <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `    <meta property="og:type" content="${seo.ogType}" />`,
    `    <meta property="og:url" content="${canonicalUrl}" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta name="twitter:url" content="${canonicalUrl}" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${description}" />`,
    `    <!--head-seo-end-->`,
  ].join('\n');
}

export function injectSsrHtml(template: string, pathname: string, appHtml: string): string {
  const headBlock = buildSeoHeadBlock(pathname);
  const withHead = template.replace(
    /<!--head-seo-start-->[\s\S]*?<!--head-seo-end-->/,
    () => headBlock
  );
  return withHead.replace('<!--ssr-outlet-->', () => appHtml);
}
