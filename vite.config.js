import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cwd } from 'node:process';

function siteMetadataPlugin(siteUrl) {
  return {
    name: 'solarvia-site-metadata',
    transformIndexHtml(html) {
      const imageUrl = `${siteUrl || ''}/og-image.svg`;
      let output = html.replaceAll('__SITE_URL__/og-image.svg', imageUrl);

      if (siteUrl) {
        output = output.replaceAll('__SITE_URL__/', `${siteUrl}/`);
      } else {
        output = output
          .replace(/^\s*<meta property="og:url"[^>]*>\r?\n/m, '')
          .replace(/^\s*<link rel="canonical"[^>]*>\r?\n/m, '');
      }

      return output;
    },
    async closeBundle() {
      const outputDirectory = resolve(cwd(), 'dist');
      const robotsPath = resolve(outputDirectory, 'robots.txt');
      const sitemapPath = resolve(outputDirectory, 'sitemap.xml');

      if (!siteUrl) {
        await writeFile(robotsPath, 'User-agent: *\nAllow: /\n', 'utf8');
        await unlink(sitemapPath).catch((error) => {
          if (error.code !== 'ENOENT') throw error;
        });
        console.warn('VITE_SITE_URL is unset; sitemap.xml was omitted until a public domain is configured.');
        return;
      }

      await writeFile(
        robotsPath,
        `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
        'utf8',
      );
      await writeFile(
        sitemapPath,
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n  </url>\n</urlset>\n`,
        'utf8',
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '');
  const configuredSiteUrl = env.VITE_SITE_URL?.trim().replace(/\/+$/, '') || '';
  let siteUrl = '';

  if (configuredSiteUrl) {
    let parsedSiteUrl;
    try {
      parsedSiteUrl = new URL(configuredSiteUrl);
    } catch {
      throw new Error('VITE_SITE_URL must be a valid absolute URL.');
    }

    if (
      (parsedSiteUrl.protocol !== 'https:' && parsedSiteUrl.hostname !== 'localhost') ||
      parsedSiteUrl.username ||
      parsedSiteUrl.password ||
      parsedSiteUrl.pathname !== '/' ||
      parsedSiteUrl.search ||
      parsedSiteUrl.hash
    ) {
      throw new Error('VITE_SITE_URL must be an HTTPS origin without a path, query, or credentials.');
    }

    siteUrl = parsedSiteUrl.origin;
  }

  return {
    devtools: {
      apply: 'serve',
    },
    plugins: [react(), siteMetadataPlugin(siteUrl)],
  };
})
