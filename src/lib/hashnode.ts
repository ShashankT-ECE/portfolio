// Hashnode posts, read once per build.
//
// Sources, tried in this order:
//   1. Hashnode's GraphQL API (gql.hashnode.com). Since 13 May 2026 this needs
//      a paid Pro plan on the blog, so without one it fails straight away.
//   2. The blog's public RSS feed, when site.hashnode.blogHost is set. Free.
//   3. src/data/hashnode-cache.json, the last list that was fetched.
//
// A successful fetch rewrites the cache file, so the next failed fetch still
// has something to show. Nothing here runs in the browser.

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '../data/site';

export interface Post {
  title: string;
  /** One-line summary. May be empty. */
  brief: string;
  url: string;
  /** ISO date string. */
  publishedAt: string;
}

interface Cache {
  fetchedAt: string | null;
  source: 'graphql' | 'rss' | null;
  posts: Post[];
}

const CACHE_PATH = join(process.cwd(), 'src', 'data', 'hashnode-cache.json');
const TIMEOUT_MS = 8000;
const MAX_POSTS = 20;

const QUERY = `query Posts($username: String!, $pageSize: Int!) {
  user(username: $username) {
    posts(page: 1, pageSize: $pageSize) {
      nodes { title brief url publishedAt }
    }
  }
}`;

function clean(text: unknown): string {
  return String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalise(list: unknown): Post[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((p) => ({
      title: clean(p?.title),
      brief: clean(p?.brief),
      url: clean(p?.url),
      publishedAt: clean(p?.publishedAt),
    }))
    .filter((p) => p.title && /^https:\/\//.test(p.url) && !Number.isNaN(Date.parse(p.publishedAt)))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_POSTS);
}

async function fromGraphql(): Promise<Post[]> {
  const res = await fetch('https://gql.hashnode.com', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      query: QUERY,
      variables: { username: site.hashnode.username, pageSize: MAX_POSTS },
    }),
    // The retired free endpoint answers with a redirect to an announcement page.
    redirect: 'manual',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status >= 300 && res.status < 400) {
    throw new Error(`GraphQL answered ${res.status} (free access is retired; it needs Hashnode Pro)`);
  }
  if (!res.ok) throw new Error(`GraphQL answered ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0]?.message ?? 'GraphQL error');
  if (!json.data?.user) throw new Error(`no Hashnode user "${site.hashnode.username}"`);
  return normalise(json.data.user.posts?.nodes);
}

function decodeXml(text: string): string {
  return text
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/** Feed summaries can carry markup; the site shows plain text only. */
function stripTags(text: string): string {
  return text.replace(/<[^>]+>/g, ' ');
}

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decodeXml(m[1].trim()) : '';
}

/** Reads the handful of RSS 2.0 fields the site shows. Exported for testing. */
export function parseRss(xml: string): Post[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  return normalise(
    items.map((item) => {
      const date = new Date(tag(item, 'pubDate'));
      return {
        title: tag(item, 'title'),
        brief: stripTags(tag(item, 'description')),
        url: tag(item, 'link'),
        publishedAt: Number.isNaN(date.getTime()) ? '' : date.toISOString(),
      };
    }),
  );
}

async function fromRss(): Promise<Post[]> {
  const host = site.hashnode.blogHost.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!host) throw new Error('no blogHost set');
  const res = await fetch(`https://${host}/rss.xml`, {
    headers: { accept: 'application/rss+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`RSS answered ${res.status}`);
  const xml = await res.text();
  if (!/<rss[\s>]/.test(xml)) throw new Error('RSS address did not return a feed');
  return parseRss(xml);
}

async function readCache(): Promise<Cache> {
  try {
    const cache = JSON.parse(await readFile(CACHE_PATH, 'utf8')) as Cache;
    return { fetchedAt: cache.fetchedAt ?? null, source: cache.source ?? null, posts: normalise(cache.posts) };
  } catch {
    return { fetchedAt: null, source: null, posts: [] };
  }
}

async function load(): Promise<Post[]> {
  const notes: string[] = [];
  for (const [source, get] of [
    ['graphql', fromGraphql],
    ['rss', fromRss],
  ] as const) {
    try {
      const posts = await get();
      // Rewrite the cache only when the list changed, so a rebuild with no new
      // posts leaves the file (and git) untouched.
      const previous = await readCache();
      if (JSON.stringify(previous.posts) !== JSON.stringify(posts)) {
        const cache: Cache = { fetchedAt: new Date().toISOString(), source, posts };
        await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n').catch(() => {});
      }
      console.log(`[hashnode] ${posts.length} post(s) from ${source}`);
      return posts;
    } catch (err) {
      const cause = err instanceof Error && err.cause instanceof Error ? ` (${err.cause.message})` : '';
      notes.push(`${source}: ${err instanceof Error ? err.message : String(err)}${cause}`);
    }
  }
  const cache = await readCache();
  console.warn(`[hashnode] using cache with ${cache.posts.length} post(s). ${notes.join('; ')}`);
  return cache.posts;
}

let pending: Promise<Post[]> | undefined;

/** Posts, newest first. Fetched once per build and shared by every page. */
export function getPosts(): Promise<Post[]> {
  pending ??= load();
  return pending;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "5 Dec 2026". Three-letter months, to match the dates on the rest of the
    site. The day is taken in Indian time (UTC+5:30), where the posts are written. */
export function formatPostDate(iso: string): string {
  const d = new Date(Date.parse(iso) + 5.5 * 60 * 60 * 1000);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
