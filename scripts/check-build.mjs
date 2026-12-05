// Astro integration: checks the finished build.
//   1. Every internal link in every page must point at a page or file that
//      exists. A dead link fails the build and names the page it is on.
//   2. Copies sitemap-index.xml to sitemap.xml, the address people expect.
import { readFileSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
}

export default function checkBuild() {
  return {
    name: 'check-build',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const dead = [];
        for (const file of htmlFiles(out)) {
          const html = readFileSync(file, 'utf8');
          for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
            if (!href.startsWith('/') || href.startsWith('//')) continue;
            const path = decodeURIComponent(href.split('#')[0].split('?')[0]);
            const target = join(out, path);
            const ok = path.endsWith('/') ? existsSync(join(target, 'index.html')) : existsSync(target);
            // Files in public/ may be linked without a slash; pages must end with one.
            if (!ok) dead.push(`${file.replace(out, '/')} links to ${href}`);
          }
        }
        if (dead.length > 0) {
          throw new Error(
            `Dead internal link(s):\n  ${dead.join('\n  ')}\nPage links must end with a slash and point at an existing page.`,
          );
        }
        const index = join(out, 'sitemap-index.xml');
        if (existsSync(index)) copyFileSync(index, join(out, 'sitemap.xml'));
        logger.info('internal links ok');
      },
    },
  };
}
