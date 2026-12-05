# tumulurishashank.com

My portfolio. A static site built with [Astro](https://astro.build).

## Build settings

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22.23.4 or newer (`.nvmrc` says 22; set `NODE_VERSION=22` if the host needs it) |
| Environment variables | none required. Optional: `PUBLIC_CF_ANALYTICS_TOKEN` for Cloudflare Web Analytics |

## Local use

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

Other commands: `npm run preview` (serve `dist/`), `npm run check` (type-check), `npm run todos` (list
everything that is still a placeholder).

## Editing content

Everything I edit is in `src/content/` (projects, work, achievements, volunteering, places) and
`src/data/` (site settings, academics, fitness, bike). Step-by-step instructions are in
[CLAUDE.md](./CLAUDE.md). With Claude Code, say "add this as a project" with notes and photos and the
`add-content` skill does the filing.

## Notes

- No backend, no API keys, no tracking unless an analytics token is set.
- Fonts (Lora, Inter) are self-hosted under the SIL Open Font License.
- Writing posts come from Hashnode at build time; see "Writing (Hashnode)" in CLAUDE.md.
