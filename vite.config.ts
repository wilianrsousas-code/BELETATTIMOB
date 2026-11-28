import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Em deploys no Netlify (process.env.URL) ou com APP_URL definido,
          // converte sitemap.xml, robots.txt e og:image para URLs absolutas oficiais.
          const deployOrigin = (process.env.APP_URL || process.env.URL || '')
            .trim()
            .replace(/\/+$/, '');
          if (deployOrigin && /^https?:\/\//i.test(deployOrigin)) {
            const sitemapFile = path.join(distDir, 'sitemap.xml');
            if (fs.existsSync(sitemapFile)) {
              const xml = fs
                .readFileSync(sitemapFile, 'utf8')
                .replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${deployOrigin}$1</loc>`);
              fs.writeFileSync(sitemapFile, xml, 'utf8');
            }

            const robotsFile = path.join(distDir, 'robots.txt');
            if (fs.existsSync(robotsFile)) {
              const txt = fs
                .readFileSync(robotsFile, 'utf8')
                .replace(/Sitemap:\s*\/sitemap\.xml/g, `Sitemap: ${deployOrigin}/sitemap.xml`);
              fs.writeFileSync(robotsFile, txt, 'utf8');
            }

            const indexFile = path.join(distDir, 'index.html');
            if (fs.existsSync(indexFile)) {
              const html = fs
                .readFileSync(indexFile, 'utf8')
                .replace(
                  /(meta\s+(?:property="og:image"|name="twitter:image")\s+content=")(\/[^"]+")/g,
                  `$1${deployOrigin}$2`
                );
              fs.writeFileSync(indexFile, html, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
