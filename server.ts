import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

interface SsrEntryModule {
  render: (url: string) => string;
  normalizePathname: (raw: string) => string;
  resolveRouteFromPath: (raw: string) => { canonicalPath: string };
  isKnownRoutePath: (raw: string) => boolean;
  injectSsrHtml: (template: string, pathname: string, appHtml: string) => string;
}

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  const rootDir = process.cwd();

  // Redirect legacy case-studies paths cleanly to canonical /portfolio paths
  app.get('/case-studies', (_req: Request, res: Response) => {
    res.redirect(301, '/portfolio');
  });
  app.get('/case-studies/:slug', (req: Request, res: Response) => {
    res.redirect(301, `/portfolio/${req.params.slug}`);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response) => {
      try {
        const rawUrl = req.originalUrl || '/';
        const rawTemplate = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
        const transformedTemplate = await vite.transformIndexHtml(rawUrl, rawTemplate);
        const ssrModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as SsrEntryModule;

        const pathname = ssrModule.normalizePathname(rawUrl);
        const known = ssrModule.isKnownRoutePath(pathname);
        const routeMatch = ssrModule.resolveRouteFromPath(pathname);
        const renderPath = known ? routeMatch.canonicalPath : pathname;
        const appHtml = ssrModule.render(renderPath);
        const html = ssrModule.injectSsrHtml(transformedTemplate, renderPath, appHtml);
        const status = known ? 200 : 404;

        res
          .status(status)
          .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
          .send(html);
      } catch (err) {
        console.error('Dev SSR error:', err);
        res.status(500).send('Internal Server Error');
      }
    });
  } else {
    const distDir = path.join(rootDir, 'dist');
    const ssrBundlePath = path.join(rootDir, 'dist-ssr', 'entry-server.js');
    const ssrModule = (await import(pathToFileURL(ssrBundlePath).href)) as SsrEntryModule;
    const ssrTemplatePath = path.join(rootDir, 'dist-ssr', 'template.html');
    const distTemplatePath = path.join(distDir, 'index.html');
    const baseTemplate = fs.existsSync(ssrTemplatePath)
      ? fs.readFileSync(ssrTemplatePath, 'utf-8')
      : fs.existsSync(distTemplatePath)
        ? fs.readFileSync(distTemplatePath, 'utf-8')
        : '';

    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
          if (rel.startsWith('assets/') && /-[a-zA-Z0-9_-]{6,}\./.test(path.basename(rel))) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=3600');
          }
        },
      })
    );

    app.get('*', (req: Request, res: Response) => {
      try {
        const pathname = ssrModule.normalizePathname(req.originalUrl || '/');
        const known = ssrModule.isKnownRoutePath(pathname);
        const routeMatch = ssrModule.resolveRouteFromPath(pathname);
        const targetPath = known ? routeMatch.canonicalPath : pathname;

        if (known) {
          const prerenderedFile =
            targetPath === '/'
              ? path.join(distDir, 'index.html')
              : path.join(distDir, targetPath.replace(/^\//, ''), 'index.html');

          if (fs.existsSync(prerenderedFile)) {
            const html = fs.readFileSync(prerenderedFile, 'utf-8');
            res
              .status(200)
              .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
              .send(html);
            return;
          }
        }

        const appHtml = ssrModule.render(targetPath);
        const html = ssrModule.injectSsrHtml(baseTemplate, targetPath, appHtml);
        res
          .status(known ? 200 : 404)
          .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
          .send(html);
      } catch (err) {
        console.error('Prod SSR error:', err);
        res.status(500).send('Internal Server Error');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
