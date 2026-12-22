// Small helpers shared by every design.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, CALM ? 0 : ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const months = j => { const [y, m] = j.from.split('-').map(Number), n = new Date(), [Y, M] = j.to ? j.to.split('-').map(Number) : [n.getFullYear(), n.getMonth() + 1]; return (Y - y) * 12 + M - m + 1; };
const span = n => [n >= 12 && Math.floor(n / 12) + ' yr', n % 12 && n % 12 + ' mo'].filter(Boolean).join(' ');
const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const links = () => `<a href="mailto:${ME.email}">${ME.email}</a>${ext(ME.github, 'GitHub')}${ext(ME.linkedin, 'LinkedIn')}${cv()}`;
// The résumé button. With a real file it is a plain download; without one the front page builds the PDF.
const cv = (t = 'Download résumé', c = '') => `<a class="cv ${c}" href="${ME.resume || '#resume'}" ${ME.resume ? 'download="Abhay-Narvade-Resume.pdf"' : ''}>${t}</a>`;
document.addEventListener('click', e => { const a = e.target.closest('a.cv'); if (a && !ME.resume) { e.preventDefault(); parent.postMessage({ want: 'resume' }, '*'); } });
// Same-page links scroll, so the address bar keeps the design's own name.
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]:not(.cv)'); if (!a) return; e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth' }); });
$$('.cvhere').forEach(e => e.innerHTML = cv());
const li = w => w.map(x => `<li>${esc(x[0])}</li>`).join('');
// Runs a drawing loop only while its element is on screen and the tab is visible.
function loop(el, fn) {
  let on = false, id = 0, last = 0;
  const tick = t => { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; fn(dt, t / 1000); id = on ? requestAnimationFrame(tick) : 0; };
  const set = v => { on = v && !document.hidden; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  let seen = true; new IntersectionObserver(e => set(seen = e[0].isIntersecting)).observe(el);
  document.addEventListener('visibilitychange', () => set(seen));
}
// A theme opened on its own goes back to the front page, which frames it.
if (window === window.parent && !/solo/.test(location.search)) location.replace('index.html#' + location.pathname.split('/').pop().replace('.html', ''));
