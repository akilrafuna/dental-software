/* Dental Software pitch site. Plain script (no modules) so index.html also opens straight from a folder. */
(() => {

/* ===== copy + config (edit here) ===== */
// All copy lives here. Albanian (sq) is the default; English (en) is the toggle.

const CONTACT = {
  phoneDisplay: '+383 43 588 563',
  wa: '38343588563',
  instagram: 'https://www.instagram.com/dentalsoftwaree/',
  instagramHandle: '@dentalsoftwaree',
};

// Black Friday offer end (Kosovo time). Change this one line to move the countdown.
const OFFER_END = '2026-11-30T23:59:59+01:00';
const PRICE = '200€';

const PRODUCTS = [
  { name: 'exocad DentalCAD', cat: 'CAD', demo: 'crown',
    sq: 'Dizajn CAD për kurora, ura, faseta dhe punime mbi implante.',
    en: 'CAD design for crowns, bridges, veneers and work on implants.' },
  { name: '3Shape Dental System', cat: 'CAD · Scan', demo: 'scan',
    sq: 'Skanim, model builder dhe dizajn protetik për laboratorë.',
    en: 'Scanning, model builder and prosthetic design for labs.' },
  { name: 'exoplan', cat: 'Implant', demo: 'implant',
    sq: 'Planifikim implantesh nga CBCT dhe udhëzues kirurgjikalë.',
    en: 'Implant planning from CBCT and surgical guides.' },
  { name: 'Blue Sky Plan', cat: 'Implant', demo: 'implant',
    sq: 'Implante, udhëzues dhe modele, të gjitha në një program.',
    en: 'Implants, guides and models, all in one program.' },
  { name: 'ArchForm', cat: 'Ortho', demo: 'align',
    sq: 'Alignerë transparentë: lëvizja e dhëmbëve fazë pas faze, gati për printim.',
    en: 'Clear aligners: tooth movement stage by stage, ready to print.' },
  { name: 'Maestro 3D', cat: 'Ortho', demo: 'align',
    sq: 'Ortho Studio: setup virtual, baza modelesh dhe alignerë.',
    en: 'Ortho Studio: virtual setups, model bases and aligners.' },
  { name: 'MillBox', cat: 'CAM', demo: 'mill',
    sq: 'CAM për frezim: vendosja në disk dhe rruga e frezës, automatikisht.',
    en: 'Milling CAM: disc nesting and toolpaths, done for you.' },
  { name: 'Chitubox', cat: 'Print', demo: 'print',
    sq: 'Slicer për printim në rrëshirë: suporte, shtresa, printim.',
    en: 'Resin printing slicer: supports, layers, print.' },
];

// Which program the studio's "Order" button sells for each demo mode
const MODE_SOFTWARE = {
  scan: '3Shape Dental System',
  crown: 'exocad DentalCAD',
  align: 'ArchForm · Maestro 3D',
  implant: 'Blue Sky Plan · exoplan',
  mill: 'MillBox',
  print: 'Chitubox',
};
const MODE_ORDER_PRODUCT = {
  scan: '3Shape Dental System', crown: 'exocad DentalCAD', align: 'ArchForm',
  implant: 'Blue Sky Plan', mill: 'MillBox', print: 'Chitubox',
};

const DICT = {
  sq: {
    'meta.title': 'Dental Software · Programe dentale me 200€ për Black Friday',
    'nav.story': 'Si punojnë',
    'nav.programs': 'Programet',
    'nav.offer': 'Oferta',
    'cta.order': 'Porosit',
    'cta.wa': 'Porosit në WhatsApp',

    'hero.eyebrow': 'Black Friday · çdo program 200€',
    'hero.title': 'Programet dentale, gati për punë.',
    'hero.lede': 'exocad, 3Shape, Blue Sky Plan, ArchForm, MillBox, Chitubox dhe të tjerë. Shihi si punojnë këtu, para se t’i blesh.',
    'hero.per': 'për program',
    'hero.scroll': 'Lëviz poshtë',
    'offer.endsIn': 'Mbaron për',
    'offer.ended': 'Oferta ka mbaruar',

    'ch.scan.label': 'Skanim',
    'ro.scan': 'Skanimi',
    'ch.crown.label': 'Kurorë',
    'ro.crown': 'Hapësira',
    'ch.align.label': 'Alignerë',
    'ro.align': 'Faza',
    'ch.implant.label': 'Implant',
    'ro.implant': 'Thellësia',
    'ch.mill.label': 'Frezim',
    'ro.mill': 'Rruga e frezës',
    'ch.print.label': 'Printim',
    'ro.print': 'Shtresa',

    'sc.title': 'Shiko çdo program në punë.',
    'sc.lede': 'Çdo video tregon hap pas hapi çfarë bën programi. Zgjidh një procedurë ose lëre të vazhdojë vetë.',
    'sc.note': 'Pamje ilustruese e procedurës',
    'sc.step': 'Hapi {n} / {m}',
    'sc.play': 'Luaj',
    'sc.pause': 'Ndalo',

    'prog.eyebrow': 'Katalogu',
    'prog.title': 'Tetë programe. Një çmim.',
    'prog.lede': 'Çdo program kushton 200€ gjatë ofertës së Black Friday. Na shkruaj dhe të ndihmojmë të zgjedhësh të duhurin.',
    'prog.demo': 'Demo 3D',
    'prog.order': 'Porosit',

    'offer.eyebrow': 'Black Friday',
    'offer.per': 'për çdo program',
    'offer.body': 'Një çmim për të gjitha programet dentale. Kur mbaron oferta, kthehen çmimet e zakonshme.',
    'offer.cta': 'Rezervo çmimin në WhatsApp',
    'cd.d': 'ditë', 'cd.h': 'orë', 'cd.m': 'min', 'cd.s': 'sek',

    'how.eyebrow': 'Si funksionon',
    'how.title': 'Tre hapa deri te programi yt.',
    'how.1.t': 'Na shkruaj',
    'how.1.d': 'Na thuaj cilin program do dhe për çfarë pune. Të përgjigjemi në WhatsApp.',
    'how.2.t': 'Kontrollojmë kompjuterin',
    'how.2.d': 'Para pagesës shohim nëse kompjuteri yt i plotëson kërkesat, që të mos ketë surpriza.',
    'how.3.t': 'Instalim dhe ndihmë',
    'how.3.d': 'Të ndihmojmë me instalimin dhe jemi këtu kur të ngecësh.',

    'faq.eyebrow': 'Pyetje',
    'faq.title': 'Pyetjet që na bëni më shpesh.',
    'faq.1.q': 'Si bëhet pagesa?',
    'faq.1.a': 'Na shkruaj në WhatsApp dhe të dërgojmë mënyrat e pagesës që pranojmë.',
    'faq.2.q': 'A punon në kompjuterin tim?',
    'faq.2.a': 'Shumica e programeve kërkojnë Windows 10 ose 11 dhe kartë grafike të mirë. Ta konfirmojmë para se të paguash.',
    'faq.3.q': 'A më ndihmoni pas blerjes?',
    'faq.3.a': 'Po. Na shkruaj kur të kesh pyetje, në shqip ose në anglisht.',
    'faq.4.q': 'Deri kur vlen çmimi 200€?',
    'faq.4.a': 'Deri në fund të ofertës së Black Friday. Numëruesi tregon sa kohë ka mbetur.',

    'foot.title': 'Na shkruaj.',
    'foot.lede': 'Përgjigjemi në WhatsApp dhe në Instagram.',
    'foot.tm': 'Emrat e programeve janë marka tregtare të pronarëve të tyre.',

    'wa.generic': 'Përshëndetje! Dua të di më shumë për ofertën e Black Friday (200€ për program).',
    'wa.product': 'Përshëndetje! Dua të porosis {p} me ofertën e Black Friday (200€).',
    'curtain.top': 'Fillimi',
  },
  en: {
    'meta.title': 'Dental Software · Dental programs at 200€ for Black Friday',
    'nav.story': 'See them work',
    'nav.programs': 'Programs',
    'nav.offer': 'Offer',
    'cta.order': 'Order',
    'cta.wa': 'Order on WhatsApp',

    'hero.eyebrow': 'Black Friday · every program 200€',
    'hero.title': 'Dental software, ready to work.',
    'hero.lede': 'exocad, 3Shape, Blue Sky Plan, ArchForm, MillBox, Chitubox and more. See them at work right here, before you buy.',
    'hero.per': 'per program',
    'hero.scroll': 'Scroll',
    'offer.endsIn': 'Ends in',
    'offer.ended': 'The offer has ended',

    'ch.scan.label': 'Scan',
    'ro.scan': 'Scan',
    'ch.crown.label': 'Crown',
    'ro.crown': 'Gap',
    'ch.align.label': 'Aligners',
    'ro.align': 'Stage',
    'ch.implant.label': 'Implant',
    'ro.implant': 'Depth',
    'ch.mill.label': 'Milling',
    'ro.mill': 'Toolpath',
    'ch.print.label': 'Printing',
    'ro.print': 'Layer',

    'sc.title': 'Watch every program at work.',
    'sc.lede': 'Each clip shows what the program does, step by step. Pick a procedure or let it play through.',
    'sc.note': 'Illustrative view of the procedure',
    'sc.step': 'Step {n} / {m}',
    'sc.play': 'Play',
    'sc.pause': 'Pause',

    'prog.eyebrow': 'Catalog',
    'prog.title': 'Eight programs. One price.',
    'prog.lede': 'Every program is 200€ during the Black Friday offer. Message us and we’ll help you pick the right one.',
    'prog.demo': '3D demo',
    'prog.order': 'Order',

    'offer.eyebrow': 'Black Friday',
    'offer.per': 'for every program',
    'offer.body': 'One price for every dental program. When the offer ends, regular prices come back.',
    'offer.cta': 'Lock the price on WhatsApp',
    'cd.d': 'days', 'cd.h': 'hrs', 'cd.m': 'min', 'cd.s': 'sec',

    'how.eyebrow': 'How it works',
    'how.title': 'Three steps to your software.',
    'how.1.t': 'Message us',
    'how.1.d': 'Tell us which program you want and what it’s for. We answer on WhatsApp.',
    'how.2.t': 'We check your computer',
    'how.2.d': 'Before you pay, we check that your computer meets the requirements, so there are no surprises.',
    'how.3.t': 'Install and help',
    'how.3.d': 'We help you install it, and we’re here when you get stuck.',

    'faq.eyebrow': 'Questions',
    'faq.title': 'What people ask us most.',
    'faq.1.q': 'How do I pay?',
    'faq.1.a': 'Message us on WhatsApp and we’ll send you the payment options we accept.',
    'faq.2.q': 'Will it run on my computer?',
    'faq.2.a': 'Most programs need Windows 10 or 11 and a decent graphics card. We confirm before you pay.',
    'faq.3.q': 'Do you help after I buy?',
    'faq.3.a': 'Yes. Message us whenever you have a question, in Albanian or English.',
    'faq.4.q': 'How long is the 200€ price valid?',
    'faq.4.a': 'Until the Black Friday offer ends. The countdown shows how much time is left.',

    'foot.title': 'Message us.',
    'foot.lede': 'We answer on WhatsApp and Instagram.',
    'foot.tm': 'Program names are trademarks of their respective owners.',

    'wa.generic': 'Hi! I’d like to know more about the Black Friday offer (200€ per program).',
    'wa.product': 'Hi! I’d like to order {p} with the Black Friday offer (200€).',
    'curtain.top': 'Top',
  },
};

/* ===== showcase clips ===== */
// Showcase clips + the procedure steps shown over them.
// To swap in real screen recordings: replace media/<id>.mp4 (+ .jpg poster) and update the step times (seconds).
const SHOWCASE = [
  {
    id: 'scan', label: 'ch.scan.label', programs: ['3Shape Dental System'],
    steps: [
      { t: 0, sq: 'Ngarkimi i skanimit intraoral', en: 'Loading the intraoral scan' },
      { t: 1.0, sq: 'Ndërtimi i sipërfaqes', en: 'Building the surface' },
      { t: 6.2, sq: 'Modeli gati për dizajn', en: 'Model ready for design' },
    ],
    meter: { key: 'ro.scan', t0: 1.0, t1: 6.2, from: 0, to: 100, fmt: (v) => `${Math.round(v)}%` },
  },
  {
    id: 'crown', label: 'ch.crown.label', programs: ['exocad DentalCAD'],
    steps: [
      { t: 0, sq: 'Dhëmbi i preparuar', en: 'The prepared tooth' },
      { t: 1.9, sq: 'Vija e preparimit', en: 'Tracing the margin line' },
      { t: 3.1, sq: 'Kurora nga biblioteka', en: 'Crown from the library' },
      { t: 6.5, sq: 'Përshtatja me kontaktet', en: 'Fitting to the contacts' },
    ],
    meter: { key: 'ro.crown', t0: 3.1, t1: 6.5, from: 1.6, to: 0.04, fmt: (v) => `${v.toFixed(2)} mm` },
  },
  {
    id: 'align', label: 'ch.align.label', programs: ['ArchForm', 'Maestro 3D'],
    steps: [
      { t: 0, sq: 'Gjendja fillestare', en: 'Starting position' },
      { t: 2.2, sq: 'Lëvizja, fazë pas faze', en: 'Movement, stage by stage' },
      { t: 8.0, sq: 'Aligneri gati për printim', en: 'Aligner ready to print' },
    ],
    meter: { key: 'ro.align', t0: 2.2, t1: 8.0, from: 0, to: 24, fmt: (v) => `${Math.round(v)} / 24` },
  },
  {
    id: 'implant', label: 'ch.implant.label', programs: ['Blue Sky Plan', 'exoplan'],
    steps: [
      { t: 0, sq: 'Leximi i CBCT-së dhe i nervit', en: 'Reading the CBCT and the nerve' },
      { t: 1.6, sq: 'Plani i implantit', en: 'Planning the implant' },
      { t: 2.6, sq: 'Vendosja e implantit', en: 'Placing the implant' },
      { t: 5.6, sq: 'Abutmenti', en: 'The abutment' },
      { t: 7.0, sq: 'Kurora mbi implant', en: 'Crown on the implant' },
    ],
    meter: { key: 'ro.implant', t0: 2.6, t1: 5.6, from: 0, to: 10, fmt: (v) => `${v.toFixed(1)} / 10 mm` },
  },
  {
    id: 'mill', label: 'ch.mill.label', programs: ['MillBox'],
    steps: [
      { t: 0, sq: 'Vendosja në disk', en: 'Nesting in the disc' },
      { t: 2.2, sq: 'Frezimi sipas rrugës', en: 'Milling the toolpath' },
      { t: 8.6, sq: 'Gati për sinterim', en: 'Ready for sintering' },
    ],
    meter: { key: 'ro.mill', t0: 2.2, t1: 8.6, from: 0, to: 100, fmt: (v) => `${Math.round(v)}%` },
  },
  {
    id: 'print', label: 'ch.print.label', programs: ['Chitubox'],
    steps: [
      { t: 0, sq: 'Pllaka dhe suportet', en: 'Plate and supports' },
      { t: 0.6, sq: 'Ndarja në shtresa', en: 'Slicing into layers' },
      { t: 2.0, sq: 'Printimi shtresë pas shtrese', en: 'Printing layer by layer' },
      { t: 8.6, sq: 'Modeli i printuar', en: 'The printed model' },
    ],
    meter: { key: 'ro.print', t0: 2.0, t1: 8.6, from: 0, to: 1240, fmt: (v) => `${Math.round(v)} / 1240` },
  },
];

/* ===== behaviour ===== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pad = (n) => String(n).padStart(2, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

let lang = localStorage.getItem('ds-lang') === 'en' ? 'en' : 'sq';
const t = (k) => DICT[lang][k] ?? DICT.sq[k] ?? '';

/* ---------------- word split for heading reveals ---------------- */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w, i) => `<span class="w"><span class="wi" style="--i:${i}">${w}</span></span>`).join(' ');
  el.setAttribute('aria-label', words.join(' '));
}

/* ---------------- WhatsApp links ---------------- */
function waHref(product) {
  const msg = product ? t('wa.product').replace('{p}', product) : t('wa.generic');
  return `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(msg)}`;
}
function refreshWa() { $$('[data-wa]').forEach((a) => { a.href = waHref(a.dataset.wa || ''); }); }

/* ---------------- language ---------------- */
function applyLang(next) {
  lang = next;
  localStorage.setItem('ds-lang', lang);
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  $$('[data-i18n]').forEach((el) => {
    const v = t(el.dataset.i18n);
    if (!v) return;
    if (el.hasAttribute('data-split')) {
      el.textContent = v;
      splitWords(el);
    } else {
      el.textContent = v;
    }
  });
  buildPrograms();
  buildShowcaseList();
  renderPlayerMeta(true);
  refreshWa();
}

/* ---------------- marquee ---------------- */
function buildMarquee() {
  const names = ['exocad', '3Shape', 'Blue Sky Plan', 'exoplan', 'ArchForm', 'Maestro 3D', 'MillBox', 'Chitubox'];
  const set = names.map((n) => `<span class="marquee-item">${n}<svg><use href="#tooth"/></svg></span>`).join('');
  $('#marqueeTrack').innerHTML = set + set;
}

/* ---------------- programs ---------------- */
function buildPrograms() {
  $('#progList').innerHTML = PRODUCTS.map((p, i) => `
    <li class="prog">
      <span class="p-idx">${pad(i + 1)}</span>
      <h3 class="p-name">${p.name}</h3>
      <p class="p-desc">${p[lang]}</p>
      <span class="p-cat">${p.cat}</span>
      <span class="p-price">200€</span>
      <div class="p-acts">
        <button class="p-demo" type="button" data-demo="${p.demo}"><svg class="ico"><use href="#play"/></svg><span>${t('prog.demo')}</span></button>
        <a class="btn btn-coral btn-sm" data-wa="${p.name}" href="${waHref(p.name)}" target="_blank" rel="noopener">${t('prog.order')}</a>
      </div>
    </li>`).join('');
}
// hover fill enters from the side the pointer came in
document.addEventListener('pointerover', (e) => {
  const row = e.target.closest?.('.prog');
  if (!row || row.contains(e.relatedTarget)) return;
  const r = row.getBoundingClientRect();
  row.style.setProperty('--from', e.clientY < r.top + r.height / 2 ? 'top' : 'bottom');
});
document.addEventListener('pointerout', (e) => {
  const row = e.target.closest?.('.prog');
  if (!row || row.contains(e.relatedTarget)) return;
  const r = row.getBoundingClientRect();
  row.style.setProperty('--from', e.clientY < r.top + r.height / 2 ? 'top' : 'bottom');
});

/* ---------------- showcase player ---------------- */
const vidA = $('#vidA');
const vidB = $('#vidB');
const playerEl = $('#player');
let scIndex = 0;
let activeVid = null;
let selectToken = 0;
let curStep = -1;
let playerInView = false;
let userPaused = false;

function buildShowcaseList() {
  $('#scList').innerHTML = SHOWCASE.map((s, i) => `
    <li class="sc-item${i === scIndex ? ' is-active' : ''}">
      <button class="sc-btn" type="button" role="tab" aria-selected="${i === scIndex}" data-sc="${i}">
        <span class="sc-n">${pad(i + 1)}</span>
        <span class="sc-name">${t(s.label)}</span>
        <span class="sc-progs">${s.programs.join(' · ')}</span>
        <span class="sc-bar"><i></i></span>
      </button>
    </li>`).join('');
}

function renderPlayerMeta(keepStep) {
  const item = SHOWCASE[scIndex];
  $('#pbProg').textContent = MODE_SOFTWARE[item.id];
  $('#pbProc').textContent = t(item.label);
  $('#meterKey').textContent = t(item.meter.key);
  const order = $('#playerOrder');
  order.dataset.wa = MODE_ORDER_PRODUCT[item.id];
  order.href = waHref(order.dataset.wa);
  $('#segments').innerHTML = item.steps.map(() => '<i><b></b></i>').join('');
  $('#playToggle').setAttribute('aria-label', userPaused ? t('sc.play') : t('sc.pause'));
  if (keepStep && curStep >= 0) setStep(curStep, true);
}

function setStep(i, force) {
  if (i === curStep && !force) return;
  curStep = i;
  const item = SHOWCASE[scIndex];
  $('#stepCount').textContent = t('sc.step').replace('{n}', i + 1).replace('{m}', item.steps.length);
  $('#stepLabel').innerHTML = `<span>${item.steps[i][lang]}</span>`;
}

function select(i) {
  scIndex = (i + SHOWCASE.length) % SHOWCASE.length;
  const item = SHOWCASE[scIndex];
  const incoming = activeVid === vidA ? vidB : vidA;
  const outgoing = activeVid;
  const token = ++selectToken;
  curStep = -1;
  incoming.poster = `media/${item.id}.jpg`;
  incoming.src = `media/${item.id}.mp4`;
  const show = () => {
    if (token !== selectToken) return;
    incoming.currentTime = 0;
    incoming.classList.add('is-on');
    if (outgoing) { outgoing.classList.remove('is-on'); setTimeout(() => outgoing.pause(), 700); }
    activeVid = incoming;
    if (playerInView && !userPaused) incoming.play().catch(() => {});
  };
  if (incoming.readyState >= 2) show(); else incoming.addEventListener('loadeddata', show, { once: true });
  $$('.sc-item').forEach((li, k) => {
    li.classList.toggle('is-active', k === scIndex);
    li.querySelector('.sc-btn').setAttribute('aria-selected', String(k === scIndex));
  });
  renderPlayerMeta(false);
  setStep(0);
}

[vidA, vidB].forEach((v) => v.addEventListener('ended', () => { if (v === activeVid) select(scIndex + 1); }));

$('#scList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-sc]');
  if (!b) return;
  userPaused = false;
  playerEl.classList.remove('is-paused');
  select(Number(b.dataset.sc));
});

$('#playToggle').addEventListener('click', () => {
  userPaused = !userPaused;
  playerEl.classList.toggle('is-paused', userPaused);
  $('#playToggle').setAttribute('aria-label', userPaused ? t('sc.play') : t('sc.pause'));
  if (!activeVid) return;
  if (userPaused) activeVid.pause(); else activeVid.play().catch(() => {});
});

new IntersectionObserver(([en]) => {
  playerInView = en.isIntersecting;
  if (!activeVid) return;
  if (playerInView && !userPaused) activeVid.play().catch(() => {}); else activeVid.pause();
}, { threshold: 0.35 }).observe(playerEl);

function fmtTime(s) { s = Math.max(0, Math.floor(s)); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }

function playerTick() {
  const item = SHOWCASE[scIndex];
  if (activeVid && item) {
    const time = activeVid.currentTime;
    const dur = activeVid.duration || item.steps[item.steps.length - 1].t + 1;
    let s = 0;
    item.steps.forEach((st, k) => { if (time >= st.t) s = k; });
    setStep(s);
    $$('#segments b').forEach((b, k) => {
      const a = item.steps[k].t;
      const e = k + 1 < item.steps.length ? item.steps[k + 1].t : dur;
      b.style.transform = `scaleX(${clamp((time - a) / (e - a))})`;
    });
    const m = item.meter;
    $('#meterVal').textContent = m.fmt(lerp(m.from, m.to, clamp((time - m.t0) / (m.t1 - m.t0))));
    $('#pbTime').textContent = `${fmtTime(time)} / ${fmtTime(dur)}`;
    const bar = $('.sc-item.is-active .sc-bar i');
    if (bar) bar.style.transform = `scaleX(${clamp(time / dur)})`;
  }
  requestAnimationFrame(playerTick);
}

/* ---------------- curtain transitions between sections ---------------- */
const curtain = $('#curtain');
const curtainLabels = { '#top': 'curtain.top', '#showcase': 'nav.story', '#programs': 'nav.programs', '#offer': 'nav.offer', '#contact': 'foot.title' };
let curtainBusy = false;
async function goTo(hash, after) {
  const target = hash === '#top' ? null : $(hash);
  if (hash !== '#top' && !target) return;
  const y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
  if (reduced || curtainBusy) { window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' }); after?.(); return; }
  curtainBusy = true;
  $('#curtainLabel').textContent = t(curtainLabels[hash] || 'curtain.top');
  curtain.classList.add('is-drawing');
  const ease = 'cubic-bezier(0.72, 0, 0.18, 1)';
  await curtain.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 620, easing: ease, fill: 'forwards' }).finished;
  window.scrollTo({ top: y, behavior: 'instant' });
  $('#nav').classList.remove('is-hidden');
  after?.();
  await wait(260);
  await curtain.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 680, easing: ease, fill: 'forwards' }).finished;
  curtain.classList.remove('is-drawing');
  curtainBusy = false;
}
document.addEventListener('click', (e) => {
  const demo = e.target.closest('[data-demo]');
  if (demo) {
    e.preventDefault();
    const i = SHOWCASE.findIndex((s) => s.id === demo.dataset.demo);
    goTo('#showcase', () => { userPaused = false; playerEl.classList.remove('is-paused'); select(i); });
    return;
  }
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.hasAttribute('data-wa')) return;
  const hash = a.getAttribute('href');
  if (hash.length < 2) return;
  e.preventDefault();
  goTo(hash);
});

/* ---------------- countdown ---------------- */
const end = new Date(OFFER_END).getTime();
function countdown() {
  const ms = end - Date.now();
  const over = ms <= 0;
  const d = over ? 0 : Math.floor(ms / 864e5);
  const h = over ? 0 : Math.floor((ms % 864e5) / 36e5);
  const m = over ? 0 : Math.floor((ms % 36e5) / 6e4);
  const s = over ? 0 : Math.floor((ms % 6e4) / 1e3);
  $$('[data-countdown]').forEach((el) => { el.textContent = over ? '—' : `${d}d ${pad(h)}:${pad(m)}:${pad(s)}`; });
  const parts = { d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
  $$('[data-cd-part]').forEach((el) => { el.textContent = parts[el.dataset.cdPart]; });
  $('.cd').hidden = over;
  $('.cd-ended').hidden = !over;
}

/* ---------------- reveals ---------------- */
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealer.unobserve(en.target); } });
}, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });

/* ---------------- header + scroll-linked bits ---------------- */
const nav = $('#nav');
const heroVisual = $('#heroVisual');
const howSteps = $('#howSteps');
const howRail = $('#howRail');
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle('is-scrolled', y > 30);
  if (!curtainBusy) {
    if (y > lastY + 6 && y > 160) nav.classList.add('is-hidden');
    else if (y < lastY - 6) nav.classList.remove('is-hidden');
  }
  lastY = y;
  const vh = window.innerHeight;
  if (y < vh * 1.2) heroVisual.style.transform = `translate3d(0, ${y * 0.12}px, 0) scale(${1 - Math.min(y / vh, 1) * 0.06})`;
  const r = howSteps.getBoundingClientRect();
  howRail.style.transform = `scaleY(${clamp((vh * 0.62 - r.top) / r.height)})`;
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ---------------- pointer: hero tilt + magnetic buttons ---------------- */
if (finePointer && !reduced) {
  const tilt = $('#heroTilt');
  $('.hero').addEventListener('pointermove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    tilt.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  });
  $('.hero').addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------------- boot ---------------- */
$('#langToggle').addEventListener('click', () => {
  applyLang(lang === 'sq' ? 'en' : 'sq');
  $$('[data-split]').forEach((el) => {
    if (el.classList.contains('is-in') || el.classList.contains('hero-title')) return;
    revealer.observe(el);
  });
});
$$('[data-contact="phone"]').forEach((el) => { el.textContent = CONTACT.phoneDisplay; });
$$('[data-contact="instagram"]').forEach((el) => { el.textContent = CONTACT.instagramHandle; });
$$('[data-contact-href="instagram"]').forEach((el) => { el.href = CONTACT.instagram; });

buildMarquee();
applyLang(lang);
select(0);
countdown();
setInterval(countdown, 1000);
requestAnimationFrame(playerTick);
onScroll();
$$('[data-split]:not(.hero-title), [data-reveal]').forEach((el) => revealer.observe(el));

const heroVideo = $('#heroVideo');
const heroReady = new Promise((r) => { if (heroVideo.readyState >= 2) r(); else heroVideo.addEventListener('loadeddata', r, { once: true }); });
Promise.race([Promise.all([document.fonts.ready, heroReady, wait(700)]), wait(2200)]).then(() => {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  heroVideo.play().catch(() => {});
  const title = $('.hero-title');
  title.style.setProperty('--base', '200ms');
  requestAnimationFrame(() => title.classList.add('is-in'));
});

})();
