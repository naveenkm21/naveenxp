// GET /api/github -> { user, url, publicRepos, repos: [...], calendar: { total, days: [[date, level]] } | null }
// Shows only the repositories listed in settings.githubRepos ("name | description", one per line), with live details.
// No key needed; an optional GITHUB_TOKEN raises GitHub's hourly limit. 502 on failure (client falls back to /data/github-snapshot.json).
import { getSite } from './_lib/store.js';
import { send, methodNotAllowed, fetchT } from './_lib/http.js';

const TTL = 15 * 60_000;
let cache = { key: '', at: 0, data: null };

export function parseRepoList(text) {
  return String(text || '').split('\n').map((l) => {
    const i = l.indexOf('|');
    return { name: (i < 0 ? l : l.slice(0, i)).trim(), note: i < 0 ? '' : l.slice(i + 1).trim() };
  }).filter((r) => /^[\w.-]{1,100}$/.test(r.name)).slice(0, 24);
}
const userOf = (url) => (/^https:\/\/(?:www\.)?github\.com\/([a-z\d](?:[a-z\d-]{0,38}))\/?$/i.exec(String(url || '')) || [])[1] || '';
const httpUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');

// the public contribution graph (GitHub's own page fragment). Optional: the window simply leaves it out if this changes.
async function calendar(user) {
  try {
    const r = await fetchT(`https://github.com/users/${user}/contributions`, { headers: { 'User-Agent': 'portfolio-site' } }, 8000);
    if (!r.ok) return null;
    const html = await r.text();
    const days = [...html.matchAll(/data-date="(\d{4}-\d\d-\d\d)"[^>]*data-level="([0-4])"/g)].map((m) => [m[1], Number(m[2])]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const total = Number((html.match(/([\d,]+)\s+contributions?\s+in the last year/i) || [])[1]?.replace(/,/g, ''));
    return days.length > 300 ? { total: Number.isFinite(total) ? total : null, days } : null;
  } catch { return null; }
}

export async function loadGithub(settings) {
  const user = userOf(settings.github), picks = parseRepoList(settings.githubRepos);
  if (!user) throw new Error('no_github_user');
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const [r, cal] = await Promise.all([
    fetchT(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers }, 8000), calendar(user),
  ]);
  if (!r.ok) throw new Error(`github ${r.status}`);
  const all = await r.json();
  const byName = new Map(all.map((x) => [x.name.toLowerCase(), x]));
  const repos = picks.map((p) => {
    const x = byName.get(p.name.toLowerCase());
    return x && { name: x.name, about: p.note || x.description || '', language: x.language || '', stars: x.stargazers_count || 0, pushed: x.pushed_at, url: x.html_url, live: httpUrl(x.homepage) };
  }).filter(Boolean);
  return { user, url: `https://github.com/${user}`, repos, calendar: cal };
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return methodNotAllowed(res, ['GET']);
  try {
    const { settings } = await getSite();
    const key = `${settings.github}\n${settings.githubRepos}`;
    if (cache.key !== key || Date.now() - cache.at > TTL) cache = { key, at: Date.now(), data: await loadGithub(settings) };
    send(res, 200, cache.data, { 'Cache-Control': 'public, max-age=0, s-maxage=900, stale-while-revalidate=86400' });
  } catch (e) {
    console.error('[api/github]', e?.message);
    send(res, 502, { error: 'github_unavailable', fallback: '/data/github-snapshot.json' });
  }
}
