import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../data/site';

/** True when a file exists in public/, e.g. publicFileExists('/resume.pdf'). */
export function publicFileExists(path: string): boolean {
  if (!path) return false;
  // The build always runs from the project root.
  return existsSync(join(process.cwd(), 'public', path.replace(/^\//, '')));
}

/** Resume link, or '' when the PDF has not been added yet. */
export function resumeHref(): string {
  return publicFileExists(site.resumePath) ? site.resumePath : '';
}
