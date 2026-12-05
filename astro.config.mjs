import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import checkBuild from './scripts/check-build.mjs';

// Static site. `npm run build` writes to dist/.
export default defineConfig({
  site: 'https://tumulurishashank.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // All CSS is small; inlining it avoids a render-blocking request.
    inlineStylesheets: 'always',
  },
  // checkBuild runs after sitemap: it fails the build on a dead internal link
  // and copies the sitemap index to /sitemap.xml.
  integrations: [sitemap(), checkBuild()],
  devToolbar: { enabled: false },
});
