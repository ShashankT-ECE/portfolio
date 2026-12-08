---
name: add-content
description: Add or update content on the portfolio site from rough notes and photos. Use when Shashank says things like "add this as a project", "add this role", "new achievement", "add a place", "update my PRs", "add my Class 12 score", or drops notes and images and asks to put them on the site. Covers projects, work roles, achievements, volunteering entries, places, fitness records, the bike, academics, resume and site links.
---

# Add content to tumulurishashank.com

Turn rough notes and photos into a correctly filed entry, then prove the site still builds.

Read `CLAUDE.md` at the repo root first. It has the field tables for every content type and the
placeholder rules. This skill is the procedure; CLAUDE.md is the reference.

## The one rule

Use only what Shashank gave you. Never invent or round a number, date, result, role, tool or quote, and
do not "improve" a claim. If a field is not covered by his notes:

- text: write `"TODO: <what is needed>"`
- number: `null`
- photo: leave the field out
- optional link: `""`

Then list every placeholder you left in your reply so he can fill them.

## Steps

1. **Work out the type** from the request. If it is genuinely unclear which type it is, ask once.

   | He says | Type | Where |
   | --- | --- | --- |
   | project, build, repo, paper demo | project | `src/content/projects/<slug>/index.md` |
   | internship, job, role | work | `src/content/work/<slug>/index.md` |
   | hackathon, award, prize, win, certificate | achievement | `src/content/achievements/<slug>/index.md` |
   | club, NSS, Toastmasters, volunteering | volunteering | `src/content/volunteering/<slug>/index.md` |
   | trip, ride, place visited | place | `src/content/places/<slug>/index.md` |
   | PR, lift, bodyweight, gym | fitness record | `src/data/fitness.ts` |
   | bike, mod, km | bike | `src/data/bike.ts` |
   | marks, CGPA, school, paper title | academics | `src/data/academics.ts` |
   | resume, video resume, links, about | site | `public/resume.pdf`, `src/data/site.ts` |

2. **Pick the slug**: lowercase, hyphens, short, stable (`cnn-accelerator`, `tessolve`, `hampi-2026`).
   For projects the slug is the public URL, so do not rename an existing one.

3. **Copy the closest existing entry** of the same type and edit it, or start from the starters at
   the end of this file. Go through every field: a copy still carries the old entry's `order`,
   `featured`, `tags`, `stack`, number labels and links. Keep the field order. Do not add fields that
   are not in `src/content.config.ts`. Only front matter is used; text below it is ignored.

4. **Place the photos** in the entry's folder (or `src/assets/` for profile, life tiles, fitness and
   bike photos, using the file names in CLAUDE.md). Rename to lowercase with hyphens. Reference them as
   `./name.jpg`. Do not resize; the build does that. Convert HEIC to JPG first. Reference only files
   that exist: a missing file fails the build, an omitted field shows the placeholder box. Look at each
   photo and write alt text that describes what is visible. Match each photo to its slot:
   - project: `hero` (the board or the thing itself), `architecture` (block diagram), `resultsImage`
     (chart, waveform or screenshot), `gallery` (everything else, each with a one-word `label`)
   - work: `logo`, `photo`
   - achievement, volunteering, place: `photo`

5. **Write the text** in his voice: plain first person, short sentences, no marketing words, no
   exclamation marks, no emoji. Tighten his notes; do not add claims. Limits that keep the layout tidy:
   - `tagline`: one line, about 60 characters
   - `summary`: one sentence a stranger can follow
   - `problem`: two or three bullets; `howItWorks`: three to five one-line stages
   - `numbers`: three or four, each with its unit in the value (`"4.2 ms"`)
   - work `points`: three bullets (what, how, result with a number if he gave one)
   - NDA work: `nda: true`, one high-level `line`, no `points`, no photo of the work

6. **Wire up the extras** only when they apply:
   - project `tags` must be from `projectTags` in `src/data/site.ts`; add a new tag there if he asks
   - `featured: true` if he wants it on the home page; set `order` so lists read in the order he wants
   - an achievement that belongs to a project gets `link: { label, href: /projects/<slug>/ }`
   - a published paper: set the `Paper` link `url` on the project and `url` in `src/data/academics.ts`

7. **Check**. Both must pass:

   ```bash
   npm run build
   ```

   ```bash
   npm run check
   ```

   A schema error names the file and field; fix the front matter, do not loosen the schema. "Dead
   internal link" means a `link.href` or `project` points at a project folder that does not exist. Then open
   the page in `npm run dev` or take a screenshot at 375px and 1280px, light and dark, and confirm the
   photos are cropped sensibly and no text overflows.

8. **Report**: the files you added or changed, the page URL, and the list of placeholders still open
   (`npm run todos` prints them, including photos, numbers and links). Commit only if he asked you to.

## Front matter starters

Project:

```md
---
title: Project name
tagline: One line on what it is.
summary: "One sentence that tells a stranger what this is and why it matters."
year: 2026
tags: [FPGA]
order: 5
featured: false
hero: ./hero.jpg
heroAlt: "What the photo shows"
numbers:
  - { label: Latency, value: null }
problem:
  - "What was slow, costly or missing."
howItWorks:
  - "First stage in one line."
architecture: ./architecture.png
architectureAlt: "Block diagram: ..."
resultsImage: ./results.png
resultsAlt: "Chart of ..."
resultsText: "What the numbers mean, in two lines."
gallery:
  - { image: ./setup.jpg, alt: "...", label: setup }
stack: [SystemVerilog]
links:
  - { label: GitHub, url: "https://github.com/ShashankT-ECE/<repo>" }
---
```

Role:

```md
---
company: Company name
line: [Role title, City]
period: Jun to Sep 2026
start: "2026-06"
logo: ./logo.png
photo: ./desk.jpg
photoAlt: "What the photo shows"
points:
  - "What I did, in one line."
tags: [SystemVerilog]
---
```

Achievement:

```md
---
title: Event name 2026
line: [Track or category, what I built]
result: null
order: 3
photo: ./prize.jpg
photoAlt: "What the photo shows"
photoLabel: prize photo
---
```

Volunteering:

```md
---
org: Organisation
role: "Role"
years: "2024 to 2026"
order: 4
photo: ./event.jpg
photoAlt: "What the photo shows"
points:
  - "What I organised or did."
---
```

Place:

```md
---
name: Place name
year: 2026
order: 1
photo: ./photo.jpg
photoAlt: "What the photo shows"
---
```

A trip with several photos uses `photos` instead of `photo` (one row, left to right in this order):

```md
photos:
  - { image: ./beach.jpg, alt: "What the photo shows" }
  - { image: ./trail.jpg, alt: "What the photo shows" }
```
