// Lists everything on the site that is still a placeholder.
// Run with: npm run todos
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const found = [];
const add = (group, where, what) => found.push({ group, where, what });

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

// 1. Lines in content and data files: TODO text, unknown numbers, photos not
//    added yet, and wording taken from the design that needs a yes or no.
const files = [...walk(join(root, 'src/content')), ...walk(join(root, 'src/data'))].filter((f) =>
  /\.(md|ts)$/.test(f),
);
for (const file of files) {
  const where = relative(root, file);
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const at = `${where}:${i + 1}`;
      const text = line.trim();
      // In .ts files a comment is documentation, unless it asks for a confirmation.
      if (/^(\/\/|\/\*|\*)/.test(text) && !/Confirm/.test(text)) return;
      if (/\bTODO\b/.test(text)) add('Text to write', at, text);
      else if (/:\s*null\b/.test(text) && !/^(\/\/|#)/.test(text)) add('Numbers to fill in', at, text);
      else if (/^#\s*(hero|photo|logo|architecture|resultsImage):/.test(text)) add('Photos to add', at, text.replace(/^#\s*/, ''));
      else if (/^(#|\/\/).*\bConfirm\b/.test(text)) add('From the design: confirm or edit', at, text.replace(/^(#|\/\/)\s*/, ''));
      else if (/^-?\s*\{ label: .*url: ""/.test(text)) add('Links to add', at, text);
    });
}

// 2. Photos that are picked up by file name.
const named = {
  'src/assets/profile': 'profile photo (home page)',
  'src/assets/life/volunteering': 'Volunteering tile (home and Life)',
  'src/assets/life/fitness': 'Fitness tile (home and Life)',
  'src/assets/life/travel-and-riding': 'Travel and riding tile (home and Life)',
  'src/assets/life/fitness-before': 'fitness "before" photo',
  'src/assets/life/fitness-now': 'fitness "now" photo',
  'src/assets/life/bike': 'bike photo',
};
for (const [base, what] of Object.entries(named)) {
  const ok = ['jpg', 'jpeg', 'png', 'webp', 'avif'].some((ext) => existsSync(join(root, `${base}.${ext}`)));
  if (!ok) add('Photos to add', `${base}.jpg`, what);
}

// 3. Site-wide settings.
const site = readFileSync(join(root, 'src/data/site.ts'), 'utf8');
if (!existsSync(join(root, 'public/resume.pdf'))) add('Site settings', 'public/resume.pdf', 'resume PDF (the Download resume button is hidden until it exists)');
if (/videoResumeUrl:\s*''/.test(site)) add('Site settings', 'src/data/site.ts', 'videoResumeUrl (the Video resume button is hidden until it is set)');
if (/blogHost:\s*''/.test(site)) add('Site settings', 'src/data/site.ts', 'hashnode.blogHost (Writing stays empty until a Hashnode blog exists and its address is set)');
if (/analyticsToken:\s*''/.test(site)) add('Site settings', 'src/data/site.ts', 'analyticsToken (optional)');
const places = existsSync(join(root, 'src/content/places')) ? readdirSync(join(root, 'src/content/places')).filter((n) => !n.startsWith('.')) : [];
if (places.length === 0) add('Text to write', 'src/content/places/', 'no places yet (the Places grid shows placeholder tiles)');

const groups = [...new Set(found.map((f) => f.group))];
for (const group of groups) {
  const items = found.filter((f) => f.group === group);
  console.log(`\n${group} (${items.length})`);
  for (const item of items) console.log(`  ${item.where}  ${item.what}`);
}
console.log(`\n${found.length} item(s) still open.`);
