import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
