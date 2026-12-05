# tumulurishashank.com

Personal portfolio of Tumuluri Shashank. Static Astro site, no backend, no framework JavaScript.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22.23.4 or newer) |
| `npm run dev` | Local preview at http://localhost:4321 |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check` | Type-check pages and content |
| `npm run todos` | List every TODO still in the content and data files |

## Rules that always apply

- **Never invent facts.** No numbers, dates, results, roles or quotes about Shashank that he has not given.
  Anything unknown stays a marked placeholder (see below) and is mentioned to him.
- Copy is plain first person. No marketing language, no exclamation marks, no emoji.
- Static only. No UI kits, no animation libraries, no client framework. The only scripts are the inline
  theme toggle (in `BaseLayout.astro`) and the project tag filter (in `src/pages/projects/index.astro`).
- Colours, type sizes and spacing come from the tokens at the top of `src/styles/global.css`. Nothing
  below 14px. Motion is limited to 150 to 200ms fades and a small hover lift.
- Every image goes through `src/components/Photo.astro` so it gets AVIF/WebP, responsive sizes, lazy
  loading and a fixed box (no layout shift).
- Internal links end with a slash: `/projects/`, `/life/fitness/`.
- After any change run `npm run build` and `npm run check`. Both must pass.

## Placeholders

| Unknown thing | How it is written | What the site shows |
| --- | --- | --- |
| Text not written yet | a string starting with `TODO:` | the hint with a dashed "TODO" marker |
| Number not known yet | `null` | a dash, as in the design |
| Photo not added yet | leave the field out (or keep the line commented) | the tinted "photo" box |
| Optional link or button | empty string `""` | nothing; it hides itself |
| Optional list | empty list `[]` | nothing; the section hides itself |

To fill one in, replace the placeholder with the real value. `npm run todos` shows what is left.

## Where things live

```
src/
  content/                 one folder per entry: <collection>/<slug>/index.md + its photos
    projects/  work/  achievements/  volunteering/  places/
  content.config.ts        the schema (allowed fields) for each collection
  data/
    site.ts                name, about text, links, resume path, video resume URL, analytics token
    academics.ts           degree, school scores, publication
    fitness.ts             transformation and personal records
    bike.ts                bike model, mods, km ridden
    hashnode-cache.json    last fetched Hashnode posts (written by the build)
  assets/                  photos referred to by name: profile.jpg, life/*.jpg
  components/              Photo, Val, Button, Tags, Icon, TopBar, Dock, Seo, LifeNav
  layouts/BaseLayout.astro head, top bar, dock, theme script
  lib/                     hashnode.ts (posts), images.ts (findImage), files.ts, todo.ts
  pages/                   one file per route
  styles/global.css        design tokens and shared classes
public/                    fonts, favicon, resume.pdf (when added)
```

Photos: JPG, PNG, WebP or AVIF. Any size; the build resizes and crops. Use lowercase file names with
hyphens. Always write alt text that says what is in the photo.

## Add or edit content

Each entry is a folder whose name is its id. For a project the folder name is also the URL
(`src/content/projects/my-project/` becomes `/projects/my-project/`). Use lowercase letters, digits and
hyphens. Put the entry's photos in the same folder and refer to them as `./photo.jpg`.

### A project

1. Create `src/content/projects/<slug>/index.md`. Copy `src/content/projects/cnn-accelerator/index.md`
   as the starting point.
2. Fill the front matter (the part between the `---` lines). There is no body text.

   | Field | Meaning |
   | --- | --- |
   | `title` | Full name, shown on the list and as the page heading |
   | `shortTitle` | Optional shorter name for the home page |
   | `tagline` | One line under the title on `/projects/` |
   | `summary` | One sentence under the heading on the project page |
   | `year` | A year, e.g. `2026` |
   | `tags` | Any of `FPGA`, `VLSI`, `AI tooling`, `Embedded` (the filter chips) |
   | `order` | Position in lists; lower comes first |
   | `featured` | `true` shows it under "Selected projects" on the home page |
   | `soon` | `true` lists it as "soon" with no page of its own |
   | `hero`, `heroAlt`, `heroLabel` | Main photo, its alt text, and the words in the placeholder box |
   | `numbers` | Key numbers: `- { label: Latency, value: "4 ms" }`; `value: null` shows a dash |
   | `problem` | Two or three plain bullets |
   | `howItWorks` | Ordered stages, one line each |
   | `architecture`, `architectureAlt` | Block diagram image and alt text |
   | `resultsImage`, `resultsAlt`, `resultsText` | Chart or waveform, alt text, two lines on what the numbers mean |
   | `gallery` | `- { image: ./setup.jpg, alt: "...", label: setup }` |
   | `stack` | Tools and languages, e.g. `[SystemVerilog, Vivado]` |
   | `links` | `- { label: GitHub, url: "https://..." }`; an empty `url` is not shown |

3. To add a new filter chip, add the tag to `projectTags` in `src/data/site.ts`.
4. Previous/next links and the list order follow `order`. Nothing else needs editing.

### A role (work experience)

1. Create `src/content/work/<slug>/index.md`. Copy `src/content/work/tessolve/index.md`.
2. Fields: `company`, optional `shortName` (home page), `line` (list of short parts shown under the
   name, e.g. `[Design verification intern, Bangalore]`), `period` (shown as written, e.g.
   `Jun to Sep 2026`), `start` (`"YYYY-MM"`, only used to sort newest first), `logo`, `photo`,
   `photoAlt`, `points` (the "What I did" bullets), `tags`.
3. For work under NDA set `nda: true` and keep `line` to one high-level part. The page then shows only
   that line. Do not add `points`.

### An achievement

1. Create `src/content/achievements/<slug>/index.md`. Copy
   `src/content/achievements/singapore-india-hackathon-2026/index.md`.
2. Fields: `title`, `line` (short parts joined with a dot, e.g. `[Industry track, what I built]`),
   `result` (the position or result in quotes; `null` shows a dash; leave the field out when there is
   no result to speak of), `year`, `order`, `photo`, `photoAlt`, `photoLabel`, and optional
   `link: { label: "...", href: /projects/<slug>/ }`.

### A volunteering entry

1. Create `src/content/volunteering/<slug>/index.md`. Copy `src/content/volunteering/nss/index.md`.
2. Fields: `org`, `role`, `years`, `order`, `photo`, `photoAlt`, `photoLabel`, `points` (one point
   shows as a sentence, several as bullets).
3. If the home page and Life hub line "NSS, Toastmasters, IETE" should change, edit `lifePages` in
   `src/data/site.ts`.

### A place

1. Create `src/content/places/<slug>/index.md` with the photo beside it:

   ```md
   ---
   name: Place name
   year: 2026
   order: 1
   photo: ./photo.jpg
   photoAlt: "What the photo shows"
   ---
   ```

2. The placeholder tiles on `/life/travel-and-riding/` disappear as soon as one place exists.

### A fitness record

Edit `src/data/fitness.ts`.

- New lift: add `{ lift: 'Overhead press', kg: 60 }` to `records`.
- Update a lift: change its `kg`. `null` shows a dash.
- `transformation.before` / `.now`: `year` and `weightKg`.
- Photos: `src/assets/life/fitness-before.jpg` and `src/assets/life/fitness-now.jpg` (portrait).
- `trainingSince`: a year. `note`: two lines of text.

### The bike

Edit `src/data/bike.ts`: `model`, `mods` (list), `kmRidden` (number). Photo: `src/assets/life/bike.jpg`.

### Academics

Edit `src/data/academics.ts`. Scores and years only; never add documents or marksheets.
`score` is a string such as `"9.17"`; `null` shows a dash. The publication's `url` links to the paper;
while it is empty the row links to the project page named in `project`.

### Site-wide things

| To change | Do this |
| --- | --- |
| Resume | Put the PDF at `public/resume.pdf`. The "Download resume" buttons appear on their own. |
| Video resume | Set `videoResumeUrl` in `src/data/site.ts`. Empty hides the button. |
| Profile photo | `src/assets/profile.jpg` (square crop works best) |
| Home and Life tiles | `src/assets/life/volunteering.jpg`, `fitness.jpg`, `travel-and-riding.jpg` |
| About text, links, email | `src/data/site.ts` |
| Analytics | Set `analyticsToken` in `src/data/site.ts`, or the `PUBLIC_CF_ANALYTICS_TOKEN` environment variable on the host |

## Writing (Hashnode)

`src/lib/hashnode.ts` loads posts once per build, in this order:

1. Hashnode's GraphQL API. Since 13 May 2026 Hashnode only answers it for blogs on the paid Pro plan,
   so without Pro this step fails immediately and the build moves on.
2. The blog's public RSS feed, when `hashnode.blogHost` in `src/data/site.ts` is set
   (e.g. `tshashank.hashnode.dev`). Free.
3. `src/data/hashnode-cache.json`, the last list that was fetched.

A successful fetch rewrites the cache file; commit it when it changes. The build never fails because of
Hashnode. The site only updates when it is rebuilt, so rebuild after publishing a post.

## Deploying

Any static host works. Build command `npm run build`, output directory `dist`, Node 22.23.4 or newer.
The site URL is set in `astro.config.mjs` (`site`) and `src/data/site.ts` (`url`); keep them the same.
