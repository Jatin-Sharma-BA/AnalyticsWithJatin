import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  isKnownRoutePath,
  normalizePathname,
  resolveRouteFromPath,
} from './data/seoMetadata';
import { injectSsrHtml } from './utils/htmlTemplate';

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={url} />
    </React.StrictMode>
  );
}

export {
  isKnownRoutePath,
  normalizePathname,
  resolveRouteFromPath,
  injectSsrHtml,
};
