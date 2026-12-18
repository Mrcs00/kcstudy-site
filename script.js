const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
const PLAY = '<svg viewBox="0 0 24 24"><path d="M4 2.5v19l10-9.5z" fill="#00d3ff"/><path d="M14 12 4 2.5l12.5 7z" fill="#00f076"/><path d="M14 12l2.5 2.5L4 21.5z" fill="#ff3a44"/><path d="M16.5 9.5 21 12l-4.5 2.5L14 12z" fill="#ffd400"/></svg>';
const store = () => KC.googlePlay
  ? `<a class="gpb" href="${KC.googlePlay}" target="_blank" rel="noopener">${PLAY}<span><small>YUKLAB OLING</small>Google Play</span></a>`
  : `<span class="gpb off">${PLAY}<span><small>TEZ ORADA</small>Google Play</span></span>`;
$$('.gp').forEach(e => e.innerHTML = store());

// Sarlavha: so'zma-so'z paydo bo'ladi
let wi = 0;
(function split(n) {
  [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w => {
        if (!w.trim()) return f.append(' ');
        const s = document.createElement('span'); s.className = 'wd'; s.style.setProperty('--i', wi++); s.textContent = w; f.append(s);
      });
      c.replaceWith(f);
    } else split(c);
  });
})($('h1'));

// Kurslar (tablar; telefonda surib ko'riladigan karusel)
const cards = l => l.books.map(b => {
  const ok = KC.available.includes(b);
  return `<article class="cc" style="--c:${KC.colors[b] || '#2563eb'}"><img src="assets/covers/${b.toLowerCase()}.jpg" alt="SNU ${b} muqovasi" loading="lazy"><div><b>SNU ${b}</b><span class="tg ${ok ? 'ok' : ''}">${ok ? 'Mavjud' : 'Tez orada'}</span><button class="btn o" data-b="${b}">Batafsil</button></div></article>`;
}).join('');
const show = i => {
  const l = KC.levels[i];
  $$('#tb button').forEach((b, j) => b.classList.toggle('on', i === j));
  $('#lv').innerHTML = `<div class="lv"><p>${l.text}</p><div class="cg">${cards(l)}</div></div>`;
};
$('#tb').innerHTML = KC.levels.map((l, i) => `<button role="tab" data-t="${i}">${l.name}</button>`).join('');
$('#tb').onclick = e => e.target.dataset.t && show(+e.target.dataset.t);
show(0);

// Modal
const md = $('#md');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-b]');
  if (b) {
    const k = b.dataset.b, ok = KC.available.includes(k), l = KC.levels.find(x => x.books.includes(k));
    $('#mc').innerHTML = `<img src="assets/covers/${k.toLowerCase()}.jpg" alt="SNU ${k}"><h3>SNU ${k}</h3><p>${l.name}: ${l.text}.</p>` +
      (ok ? `<p>Video darslar, lug'at va mashqlar ilova ichida.</p>${store()}` : `<p>Bu kurs tez orada ilovaga qo'shiladi.</p>`);
    md.showModal();
  }
  if (e.target === md || e.target.closest('.x')) md.close();
});

// Tungi rejim
$('#th').onclick = () => {
  const n = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.classList.add('tx'); root.dataset.theme = n;
  try { localStorage.setItem('kc-theme', n); } catch (e) {}
  setTimeout(() => root.classList.remove('tx'), 500);
};

// Menyu
const mb = $('#mb'), nv = $('#nv');
mb.onclick = () => mb.setAttribute('aria-expanded', nv.classList.toggle('o'));
nv.onclick = e => { if (e.target.tagName === 'A') { nv.classList.remove('o'); mb.setAttribute('aria-expanded', false); } };

// Scroll: progress, header, mobil panel, parallaks
let tick = 0, dlSeen = false;
const onScroll = () => {
  tick = 0;
  const y = scrollY, max = root.scrollHeight - innerHeight;
  $('#hd').classList.toggle('s', y > 8);
  $('#pg').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  $('#sb').classList.toggle('on', y > innerHeight * .7 && !dlSeen);
  if (!RM) $$('.pw .ph').forEach(p => {
    const r = p.parentElement.getBoundingClientRect();
    p.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * -.07}px`;
  });
};
addEventListener('scroll', () => tick || (tick = requestAnimationFrame(onScroll)), { passive: true });
onScroll();
new IntersectionObserver(e => { dlSeen = e[0].isIntersecting; onScroll(); }).observe($('#download'));

// Reveal va faol bo'lim
const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add('in'), io.unobserve(x.target))), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));
const so = new IntersectionObserver(es => es.forEach(x => x.isIntersecting &&
  $$('#nv a').forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + x.target.id))), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => so.observe(s));

// Sichqoncha: telefon parallaksi, 3D kartalar, magnit tugmalar (faqat kompyuterda)
if (!RM && matchMedia('(hover:hover)').matches) {
  const hp = $('.hero .phones');
  $('.hero').addEventListener('pointermove', e => {
    const r = hp.getBoundingClientRect();
    hp.style.setProperty('--mx', Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)));
    hp.style.setProperty('--my', Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)));
  });
  document.addEventListener('pointermove', e => {
    const c = e.target.closest('.fc,.cc'), b = e.target.closest('.btn,.gpb');
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 10 + 'deg'); }
    if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .15}px ${(e.clientY - r.top - r.height / 2) * .25}px`; }
  });
  document.addEventListener('pointerout', e => {
    const c = e.target.closest('.fc,.cc'), b = e.target.closest('.btn,.gpb');
    if (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }
    if (b) b.style.translate = '';
  });
}

// Gul barglari (canvas): ko'rinib turganda ishlaydi, telefonda kamroq
(() => {
  const c = $('#pt'); if (!c || RM) return;
  const x = c.getContext('2d'); let W, H, P = [], run = true;
  const np = r => ({ x: Math.random() * W, y: r ? Math.random() * H : -20, s: 4 + Math.random() * 6, v: .3 + Math.random() * .7, w: Math.random() * 6, a: Math.random() * 6 });
  const rs = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; P = Array.from({ length: innerWidth < 700 ? 14 : 30 }, () => np(true)); };
  const f = () => {
    if (run) {
      x.clearRect(0, 0, W, H);
      x.fillStyle = root.dataset.theme === 'dark' ? 'rgba(253,230,138,.5)' : 'rgba(251,182,206,.8)';
      P.forEach(p => {
        p.y += p.v; p.w += .02; p.x += Math.sin(p.w) * .6 + .2; p.a += .02;
        if (p.y > H + 20 || p.x > W + 20) Object.assign(p, np(false));
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.beginPath(); x.ellipse(0, 0, p.s, p.s * .55, 0, 0, 7); x.fill(); x.restore();
      });
    }
    requestAnimationFrame(f);
  };
  new IntersectionObserver(e => run = e[0].isIntersecting).observe(c);
  addEventListener('resize', rs); rs(); f();
})();

// Footer: faqat to'ldirilgan havolalar
[['Google Play', KC.googlePlay], ['Telegram', KC.telegram], ['Instagram', KC.instagram], ['YouTube', KC.youtube], ['Email', KC.email && 'mailto:' + KC.email]]
  .filter(x => x[1]).forEach(([n, u]) => $('#soc').insertAdjacentHTML('beforeend', `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`));
