// My GitHub: a window onto chosen repositories, live from /api/github (falls back to a saved snapshot).
import { h, setupRoot, menubar, toolbar, statusbar, addressbar, sideBox, msgbox, iconSVG, plural } from './projects.kit.js';

const LANG = { TypeScript: '#3178c6', JavaScript: '#e8c51d', Python: '#3572a5', Java: '#b07219', 'C++': '#f34b7d', HTML: '#e34c26', CSS: '#663399', Kotlin: '#a97bff', 'Jupyter Notebook': '#da5b0b' };
const LEVEL = ['#e4e2d6', '#b5dc9a', '#7cc05a', '#4a9f22', '#2c6d12'];
const fmtDay = (d) => new Date(d + 'T12:00:00').toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
function ago(iso) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(iso)) / 864e5));
  if (days < 1) return 'today';
  if (days < 2) return 'yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days < 700) return `${Math.round(days / 30.4)} months ago`;
  return `${Math.round(days / 365)} years ago`;
}
const openUrl = (u) => window.open(u, '_blank', 'noopener');

export default {
  id: 'github',
  title: 'My GitHub',
  icon: 'github',
  size: [800, 590],
  minSize: [360, 300],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    let alive = true, data = null, live = false, sort = 'picked', lang = '';

    const profile = () => data && openUrl(data.url);
    const setSort = (s) => { sort = s; render(); };
    const menus = menubar([
      { label: '&File', items: [
        { label: '&Open Profile on GitHub', disabled: () => !data, action: profile },
        { sep: true }, { label: '&Close', action: () => ctx.close() },
      ] },
      { label: '&View', items: [
        { label: '&Featured Order', checked: () => sort === 'picked', action: () => setSort('picked') },
        { label: '&Recently Updated', checked: () => sort === 'recent', action: () => setSort('recent') },
        { sep: true }, { label: '&Refresh', shortcut: 'F5', action: () => load() },
      ] },
      { label: '&Help', items: [{ label: '&About My GitHub', action: () => msgbox(root, { title: 'About My GitHub', icon: 'info32', text: 'My GitHub, version 1.0\n\nA hand-picked set of repositories.\nDates and activity come from GitHub.' }) }] },
    ]);
    const tools = toolbar([
      { id: 'refresh', icon: 'refresh', label: 'Refresh', action: () => load() }, '|',
      { id: 'profile', icon: 'globe', label: 'Open Profile', action: profile },
      { id: 'projects', icon: 'folder', label: 'My Projects', action: () => ctx.openApp('projects') },
    ]);
    const addr = addressbar({ icon: 'web', value: 'github.com', onGo: profile });
    const boxLang = sideBox({ title: 'Languages', items: [] });
    const boxView = sideBox({ title: 'Arrange by', items: [
      { icon: 'tiles', label: 'Featured order', action: () => setSort('picked') },
      { icon: 'refresh', label: 'Recently updated', action: () => setSort('recent') },
    ] });
    const boxPlaces = sideBox({ title: 'Other Places', items: [
      { icon: 'folder', label: 'My Projects', action: () => ctx.openApp('projects') },
      { icon: 'doc', label: 'My Resume', action: () => ctx.openApp('resume') },
      { icon: 'mail', label: 'Contact Me', action: () => ctx.openApp('contact') },
    ] });
    const main = h('div', { class: 'kx-main gh-main', tabindex: '0', role: 'region', 'aria-label': 'Repositories' });
    const status = statusbar([{ text: 'Connecting to GitHub...', flex: true }, { text: '', width: 120 }]);
    root.append(menus, tools, addr, h('div', { class: 'kx-explorer-body' }, h('aside', { class: 'kx-sidepane' }, boxLang, boxView, boxPlaces), main), status);

    function graph(cal) {
      const first = new Date(cal.days[0][0] + 'T12:00:00').getDay();
      const tip = cal.total == null ? 'Contributions in the last year' : `${cal.total.toLocaleString()} contributions in the last year`;
      const weeks = Math.ceil((first + cal.days.length) / 7);
      // one SVG instead of ~370 elements
      const rects = cal.days.map((d, i) => { const n = i + first; return `<rect x="${((n / 7) | 0) * 10}" y="${(n % 7) * 10}" width="8" height="8" rx="1" fill="${LEVEL[d[1]] || LEVEL[0]}"/>`; }).join('');
      return h('section', { class: 'gh-graph' }, h('h2', { text: tip }),
        h('div', { class: 'gh-cells', role: 'img', 'aria-label': `${tip}, ${fmtDay(cal.days[0][0])} to ${fmtDay(cal.days[cal.days.length - 1][0])}`, html: `<svg width="${weeks * 10}" height="70" viewBox="0 0 ${weeks * 10} 70" aria-hidden="true">${rects}</svg>` }));
    }
    function card(r) {
      return h('article', { class: 'gh-card' },
        h('h3', {}, h('span', { html: iconSVG('folder', 16) }), h('a', { href: r.url, target: '_blank', rel: 'noopener', text: r.name.replace(/-{2,}/g, ' - ') })),
        h('p', { text: r.about }),
        h('div', { class: 'gh-meta' },
          r.language ? h('span', {}, h('i', { class: 'gh-dot', style: { background: LANG[r.language] || '#8a919b' } }), r.language) : null,
          r.stars ? h('span', { text: `★ ${r.stars}` }) : null,
          h('span', { text: `Updated ${ago(r.pushed)}` })),
        h('div', { class: 'gh-btns' },
          h('button', { class: 'xp-btn', type: 'button', onclick: () => openUrl(r.url), 'aria-label': `Code for ${r.name}` }, 'View code'),
          r.live ? h('button', { class: 'xp-btn', type: 'button', onclick: () => openUrl(r.live), 'aria-label': `Live demo of ${r.name}` }, 'Try it live') : null));
    }
    function render() {
      if (!data) return;
      const langs = [...new Set(data.repos.map((r) => r.language).filter(Boolean))];
      boxLang.setItems([['', 'All languages'], ...langs.map((l) => [l, l])].map(([v, label]) => ({
        icon: v === lang ? 'folderOpen' : 'folder', label: `${label} (${v ? data.repos.filter((r) => r.language === v).length : data.repos.length})`, action: () => { lang = v; render(); } })));
      let list = data.repos.filter((r) => !lang || r.language === lang);
      if (sort === 'recent') list = [...list].sort((a, b) => (a.pushed < b.pushed ? 1 : -1));
      main.textContent = '';
      if (data.calendar) main.append(graph(data.calendar));
      main.append(h('h2', { class: 'gh-h', text: lang ? `${lang} repositories` : 'Featured repositories' }), h('div', { class: 'gh-cards' }, list.map(card)));
      status.set(0, `${list.length} ${plural(list.length, 'repository', 'repositories')}`);
      status.set(1, live ? 'Live from GitHub' : 'Saved copy');
    }
    async function load() {
      status.set(0, 'Connecting to GitHub...');
      if (!data) main.replaceChildren(h('p', { class: 'gh-note', text: 'Loading repositories...' }));
      const get = (u) => fetch(u).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status)))).then((j) => (Array.isArray(j.repos) && j.repos.length ? j : Promise.reject(new Error('empty'))));
      try { data = await get('/api/github'); live = true; } catch (_) {
        if (!data) { try { data = await get('/data/github-snapshot.json'); } catch (_) { /* nothing saved */ } live = false; }
      }
      if (!alive) return;
      if (!data) { main.replaceChildren(h('p', { class: 'gh-note', text: 'GitHub could not be reached. Press Refresh to try again.' })); status.set(0, 'Not connected'); return; }
      addr.set(data.url.replace('https://', ''), 'web');
      render();
    }
    bag.on(root, 'keydown', (e) => { if (e.key === 'F5') { e.preventDefault(); load(); } });
    load();
    return { unmount() { alive = false; bag.dispose(); } };
  },
};
