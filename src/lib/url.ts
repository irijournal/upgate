/** Base-path aware links. Works on a custom domain ('/') and on GitHub Pages ('/upgate/'). */
const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE = RAW_BASE.endsWith('/') ? RAW_BASE : RAW_BASE + '/';

/** Pages always end in a slash, so that a link never takes the detour over a redirect. Files (with a dot) stay as they are. */
export function url(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return BASE + path.replace(/^\/+/, '').replace(/(^|\/)([\w-]+)$/, '$1$2/');
}

/** The fictional concept demos have playful icons of their own. */
export const demoEmoji = (name: string) => url(`emoji/${name}.webp`);

/** Absolute URL for canonical / OG / schema. */
export function absolute(path = '', site?: URL | string): string {
  const origin = (site ? new URL(site.toString()) : new URL('https://upgate.in')).origin;
  return origin + url(path);
}
