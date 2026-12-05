// Unknown content convention used across the site:
//   - text not written yet  -> a string starting with "TODO"
//   - number not known yet  -> null (renders as a dash)
//   - optional thing unset  -> empty string / empty list (the element hides)

export function isTodo(value: unknown): boolean {
  return typeof value === 'string' && /^\s*TODO\b/i.test(value);
}

/** True when there is nothing to show at all (null, undefined, '', []). */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/** Text after the "TODO:" prefix, used as the visible hint. */
export function todoHint(value: string): string {
  return value.replace(/^\s*TODO\b[:\s-]*/i, '').trim();
}
