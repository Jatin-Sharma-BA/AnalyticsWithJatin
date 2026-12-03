import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllStaticRoutes, getPageSeoMeta } from '../src/data/seoMetadata';
import { injectSsrHtml } from '../src/utils/htmlTemplate';

async function prerender() {
  const rootDir = process.cwd();
  const distDir = path.join(rootDir, 'dist');
  const templatePath = path.join(distDir, 'index.html');
  const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}. Run vite build first.`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryPath}. Run vite build --ssr first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'dist-ssr', 'template.html'), template, 'utf-8');
  const ssrModule = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: (url: string) => string;
  };

  const routes = getAllStaticRoutes();
  const seenTitles = new Set<string>();
  const seenDescriptions = new Set<string>();
  const seenCanonicals = new Set<string>();

  for (const route of routes) {
    const seo = getPageSeoMeta(route);

    if (seo.title.length >= 60) {
      throw new Error(`Title exceeds 59 chars for ${route}: (${seo.title.length}) "${seo.title}"`);
    }
    if (seo.description.length >= 155) {
      throw new Error(
        `Description exceeds 154 chars for ${route}: (${seo.description.length}) "${seo.description}"`
      );
    }
    if (seenTitles.has(seo.title)) {
      throw new Error(`Duplicate title detected for ${route}: "${seo.title}"`);
    }
    if (seenDescriptions.has(seo.description)) {
      throw new Error(`Duplicate description detected for ${route}: "${seo.description}"`);
    }
    if (seenCanonicals.has(seo.canonicalUrl)) {
      throw new Error(`Duplicate canonical detected for ${route}: "${seo.canonicalUrl}"`);
    }

    seenTitles.add(seo.title);
    seenDescriptions.add(seo.description);
    seenCanonicals.add(seo.canonicalUrl);

    const appHtml = ssrModule.render(route);
    const fullHtml = injectSsrHtml(template, route, appHtml);

    if (/noindex/i.test(fullHtml)) {
      throw new Error(`Detected forbidden noindex in prerendered HTML for ${route}`);
    }

    const outFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, fullHtml, 'utf-8');
  }

  console.log(`Prerendered ${routes.length} routes successfully with unique SEO metadata.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
