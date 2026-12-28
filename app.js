'use strict';
/* DesertRose Perfumes — Blend Bar + collection + bag.
   Price logic is pure and exported so it can be tested in Node. */

const NOTES = [
  { id: 'oud',        name: 'Oud',        arabic: 'عود',      price: 90 },
  { id: 'saffron',    name: 'Saffron',    arabic: 'زعفران',   price: 85 },
  { id: 'leather',    name: 'Leather',    arabic: 'جلد',      price: 65 },
  { id: 'amber',      name: 'Amber',      arabic: 'عنبر',     price: 60 },
  { id: 'rose',       name: 'Taif Rose',  arabic: 'ورد',      price: 55 },
  { id: 'musk',       name: 'White Musk', arabic: 'مسك',      price: 50 },
  { id: 'sandalwood', name: 'Sandalwood', arabic: 'صندل',     price: 45 },
  { id: 'vanilla',    name: 'Vanilla',    arabic: 'فانيليا',  price: 40 },
];
const SIZES = [
  { ml: 30,  base: 180, factor: 0.7, label: 'Travel' },
  { ml: 50,  base: 260, factor: 1,   label: 'Signature' },
  { ml: 100, base: 420, factor: 1.7, label: 'Grand' },
];
const MIN_NOTES = 2, MAX_NOTES = 5;
const INTENSITY_NAMES = ['', 'soft', 'gentle', 'balanced', 'rich', 'bold'];

/* Live blend price in AED, rounded to the nearest 5.
   notes: array of note ids · sizeMl: 30/50/100 · intensity: 1..5 */
function calcBlendPrice(noteIds, sizeMl, intensity) {
  const size = SIZES.find(s => s.ml === sizeMl) || SIZES[1];
  const notesTotal = noteIds.reduce((sum, id) => {
    const n = NOTES.find(x => x.id === id);
    return sum + (n ? n.price : 0);
  }, 0);
  const intensityExtra = (Math.min(5, Math.max(1, intensity)) - 1) * 15;
  const raw = size.base + notesTotal * size.factor + intensityExtra;
  return Math.round(raw / 5) * 5;
}

const PRODUCTS = [
  { id: 'oud-royale',    name: 'Oud Royale',    family: 'oud',    notes: 'Cambodi oud · amber resin · gold musk', price: 540, img: 'assets/oud-royale.jpg' },
  { id: 'midnight-oud',  name: 'Midnight Oud',  family: 'oud',    notes: 'Smoked agarwood · leather · black amber', price: 495, img: 'assets/midnight-oud.jpg' },
  { id: 'desert-rose',   name: 'Desert Rose',   family: 'floral', notes: 'Taif rose · saffron · soft oud', price: 420, img: 'assets/desert-rose.jpg' },
  { id: 'rose-noir',     name: 'Rose Noir',     family: 'floral', notes: 'Dark rose petals · patchouli · musk', price: 385, img: 'assets/rose-noir.jpg' },
  { id: 'amber-dusk',    name: 'Amber Dusk',    family: 'warm',   notes: 'Warm amber · incense smoke · sandalwood', price: 460, img: 'assets/amber-dusk.jpg' },
  { id: 'golden-attar',  name: 'Golden Attar',  family: 'warm',   notes: 'Pure attar oil · oud chips · honeyed amber', price: 310, img: 'assets/golden-attar.jpg' },
  { id: 'musk-al-layl',  name: 'Musk Al Layl',  family: 'warm',   notes: 'White musk · vanilla · night jasmine', price: 355, img: 'assets/musk-al-layl.jpg' },
  { id: 'bakhoor-nights',name: 'Bakhoor Nights',family: 'oud',    notes: 'Bakhoor smoke · oud wood · amber', price: 275, img: 'assets/bakhoor-nights.jpg' },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NOTES, SIZES, PRODUCTS, calcBlendPrice, MIN_NOTES, MAX_NOTES };
}

/* ---------------- Browser only below ---------------- */
if (typeof document !== 'undefined') {
  const $ = s => document.querySelector(s);
  const aed = n => 'AED ' + n.toLocaleString('en-US');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav shrink/blur + burger */
  const nav = $('#nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });
  $('#burger').onclick = () => $('#nav-links').classList.toggle('open');
  document.querySelectorAll('#nav-links a').forEach(a => a.onclick = () => $('#nav-links').classList.remove('open'));

  /* Pinned hero scroll-zoom */
  const heroPin = $('.hero-pin'), heroImg = $('#hero-img'), heroText = $('#hero-text'),
        heroShade = $('#hero-shade'), heroMeta = $('#hero-meta');
  let ticking = false;
  function heroZoom() {
    ticking = false;
    if (reducedMotion) return;
    const total = heroPin.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / total));
    heroImg.style.transform = 'scale(' + (1.02 + p * 0.5) + ')';
    heroImg.style.objectPosition = 'center ' + (55 - p * 12) + '%';
    const fade = Math.max(0, 1 - p * 1.9);
    heroText.style.opacity = fade;
    heroText.style.transform = 'translateY(' + (-p * 90) + 'px)';
    heroMeta.style.opacity = fade;
    heroShade.style.background =
      'linear-gradient(90deg,rgba(23,16,9,' + (0.82 + p * 0.12) + '),rgba(23,16,9,' + (0.25 + p * 0.4) + ') 55%,rgba(23,16,9,' + (0.05 + p * 0.45) + ')),' +
      'linear-gradient(180deg,rgba(23,16,9,.5),transparent 38%,rgba(23,16,9,.94) 92%)';
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(heroZoom); } }, { passive: true });
  heroZoom();

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Toast */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ---------- Cart ---------- */
  const cart = new Map(); // id -> {id,name,detail,price,qty,img}
  function cartCount() { return [...cart.values()].reduce((s, i) => s + i.qty, 0); }
  function cartTotal() { return [...cart.values()].reduce((s, i) => s + i.price * i.qty, 0); }

  function addToCart(item) {
    const existing = cart.get(item.id);
    if (existing) existing.qty += 1;
    else cart.set(item.id, Object.assign({ qty: 1 }, item));
    renderCart(true);
    toast(item.name + ' added to your bag');
  }

  function renderCart(bump) {
    const items = [...cart.values()];
    const badge = $('#cart-badge');
    badge.textContent = cartCount();
    if (bump) { badge.classList.add('bump'); setTimeout(() => badge.classList.remove('bump'), 320); }
    $('#drawer-total').textContent = aed(cartTotal());
    $('#drawer-empty').style.display = items.length ? 'none' : 'block';
    $('#drawer-order').disabled = !items.length;
    $('#order-submit').disabled = !items.length;
    $('#order-summary').textContent = items.length
      ? 'Your bag: ' + cartCount() + ' item' + (cartCount() > 1 ? 's' : '') + ', ' + aed(cartTotal()) + ' (demo prices). Tell us where it goes.'
      : 'Your bag is empty — blend a perfume or add one from the collection.';
    $('#drawer-list').innerHTML = items.map(i =>
      '<li><img src="' + i.img + '" alt="">' +
      '<div class="di-info"><strong>' + i.name + '</strong><span>' + i.detail + '</span>' +
      '<span class="di-price">' + aed(i.price * i.qty) + '</span>' +
      '<div class="stepper"><button data-dec="' + i.id + '" aria-label="One less ' + i.name + '">−</button>' +
      '<b>' + i.qty + '</b>' +
      '<button data-inc="' + i.id + '" aria-label="One more ' + i.name + '">+</button></div></div>' +
      '<button class="remove" data-remove="' + i.id + '" aria-label="Remove ' + i.name + '">✕</button></li>'
    ).join('');
    document.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => { cart.get(b.dataset.inc).qty++; renderCart(true); });
    document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => {
      const it = cart.get(b.dataset.dec);
      it.qty--; if (it.qty <= 0) cart.delete(it.id);
      renderCart(false);
    });
    document.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => { cart.delete(b.dataset.remove); renderCart(false); toast('Removed from your bag'); });
  }

  /* ---------- Perfume builder ---------- */
  const blend = { notes: new Set(['oud', 'rose']), sizeMl: 50, intensity: 3 };

  $('#note-pills').innerHTML = NOTES.map(n =>
    '<button class="note-pill" data-note="' + n.id + '" aria-pressed="false">' +
    '<span class="arabic" lang="ar">' + n.arabic + '</span>' + n.name +
    '<small>+' + aed(n.price) + '</small></button>'
  ).join('');
  $('#size-row').innerHTML = SIZES.map(s =>
    '<button class="size-btn" data-size="' + s.ml + '" aria-pressed="false">' +
    '<strong>' + s.ml + ' ml</strong><span>' + s.label + '</span></button>'
  ).join('');

  document.querySelectorAll('[data-note]').forEach(b => b.onclick = () => {
    const id = b.dataset.note;
    if (blend.notes.has(id)) blend.notes.delete(id);
    else {
      if (blend.notes.size >= MAX_NOTES) { toast('A blend holds at most ' + MAX_NOTES + ' notes — remove one first'); return; }
      blend.notes.add(id);
    }
    renderBlend();
  });
  document.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { blend.sizeMl = +b.dataset.size; renderBlend(); });
  $('#intensity').addEventListener('input', e => { blend.intensity = +e.target.value; renderBlend(); });

  function blendName(noteIds) {
    const names = noteIds.map(id => NOTES.find(n => n.id === id).name);
    if (!names.length) return 'Your blend';
    if (names.length === 1) return names[0] + ' Solo';
    return names[0] + ' & ' + names[names.length - 1];
  }

  function renderBlend() {
    const noteIds = [...blend.notes];
    const price = calcBlendPrice(noteIds, blend.sizeMl, blend.intensity);
    document.querySelectorAll('[data-note]').forEach(b => {
      const on = blend.notes.has(b.dataset.note);
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('[data-size]').forEach(b => {
      const on = +b.dataset.size === blend.sizeMl;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    $('#intensity-name').textContent = '— ' + INTENSITY_NAMES[blend.intensity];
    $('#bl-title').textContent = blendName(noteIds);
    $('#bl-notes').textContent = noteIds.length
      ? noteIds.map(id => NOTES.find(n => n.id === id).name).join(' · ')
      : 'No notes yet';
    $('#bl-meta').textContent = blend.sizeMl + ' ml · Intensity ' + blend.intensity + '/5';
    $('#bottle-glow').style.opacity = 0.12 + blend.intensity * 0.15;
    $('#blend-price').textContent = aed(price);
    $('#progress-bar').style.width = Math.min(100, noteIds.length / MIN_NOTES * 100) + '%';

    const hint = $('#blend-hint'), note = $('#capacity-note');
    if (noteIds.length === 0) { hint.textContent = 'Pick at least 2 notes to begin your blend.'; note.textContent = 'A blend holds 2 to 5 notes.'; }
    else if (noteIds.length < MIN_NOTES) { hint.textContent = 'One more note and your blend is ready.'; note.textContent = (MAX_NOTES - noteIds.length) + ' note places left.'; }
    else if (noteIds.length >= MAX_NOTES) { hint.textContent = 'A full, complex blend. The perfumer will be impressed.'; note.textContent = 'Your blend is full — 5 notes.'; }
    else { hint.textContent = 'Beautiful. Add it to your bag, or keep blending.'; note.textContent = (MAX_NOTES - noteIds.length) + ' note places left.'; }
    $('#add-blend').disabled = noteIds.length < MIN_NOTES;
  }

  $('#add-blend').onclick = () => {
    const noteIds = [...blend.notes].sort();
    addToCart({
      id: 'blend-' + noteIds.join('-') + '-' + blend.sizeMl + '-' + blend.intensity,
      name: 'My Blend — ' + blendName(noteIds),
      detail: noteIds.map(id => NOTES.find(n => n.id === id).name).join(', ') +
              ' · ' + blend.sizeMl + ' ml · intensity ' + blend.intensity + '/5',
      price: calcBlendPrice(noteIds, blend.sizeMl, blend.intensity),
      img: 'assets/bottle.jpg',
    });
    openDrawer(true);
  };
  renderBlend();

  /* ---------- Collection rail ---------- */
  const FAMILY_LABEL = { oud: 'Oud', floral: 'Floral', warm: 'Warm & Amber' };
  function renderRail(family) {
    const list = PRODUCTS.filter(p => family === 'all' || p.family === family);
    $('#rail').innerHTML = list.map(p =>
      '<article class="rail-card"><div class="img-wrap"><img src="' + p.img + '" alt="' + p.name + ' perfume" loading="lazy" draggable="false"></div>' +
      '<div class="rc-body"><span class="rc-family">' + FAMILY_LABEL[p.family] + ' · 50 ml</span>' +
      '<h3>' + p.name + '</h3><p>' + p.notes + '</p>' +
      '<div class="rc-foot"><span class="price">' + aed(p.price) + '</span>' +
      '<button class="add-cart" data-add="' + p.id + '">Add</button></div></div></article>'
    ).join('');
    document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
      const p = PRODUCTS.find(x => x.id === b.dataset.add);
      addToCart({ id: p.id, name: p.name, detail: p.notes + ' · 50 ml', price: p.price, img: p.img });
    });
  }
  renderRail('all');
  $('#family-tabs').addEventListener('click', e => {
    const tab = e.target.closest('.tab'); if (!tab) return;
    document.querySelectorAll('#family-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderRail(tab.dataset.family);
    $('#rail').scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  const rail = $('#rail');
  $('#rail-next').onclick = () => rail.scrollBy({ left: 430, behavior: reducedMotion ? 'auto' : 'smooth' });
  $('#rail-prev').onclick = () => rail.scrollBy({ left: -430, behavior: reducedMotion ? 'auto' : 'smooth' });
  let dragging = false, startX = 0, startScroll = 0, moved = false;
  rail.addEventListener('pointerdown', e => { dragging = true; moved = false; startX = e.clientX; startScroll = rail.scrollLeft; rail.classList.add('dragging'); });
  addEventListener('pointermove', e => {
    if (!dragging) return;
    if (Math.abs(e.clientX - startX) > 6) moved = true;
    rail.scrollLeft = startScroll - (e.clientX - startX);
  });
  addEventListener('pointerup', () => { dragging = false; rail.classList.remove('dragging'); });
  rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  /* ---------- Drawer ---------- */
  const drawer = $('#drawer'), shade = $('#drawer-shade');
  function openDrawer(o) { drawer.classList.toggle('on', o); shade.classList.toggle('on', o); }
  $('#cart-btn').onclick = () => openDrawer(true);
  $('#drawer-close').onclick = () => openDrawer(false);
  shade.onclick = () => openDrawer(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') openDrawer(false); });
  $('#drawer-order').onclick = () => {
    openDrawer(false);
    document.querySelector('#order').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setTimeout(() => $('#o-name').focus({ preventScroll: true }), reducedMotion ? 50 : 800);
  };

  /* ---------- Order via WhatsApp ---------- */
  $('#order-form').addEventListener('submit', e => {
    e.preventDefault();
    const items = [...cart.values()];
    if (!items.length) { toast('Your bag is empty'); return; }
    const lines = [
      'DesertRose Perfumes — Order (demo prices, AED)',
      'Name: ' + $('#o-name').value,
      'City: ' + $('#o-city').value,
      'Delivery: ' + $('#o-delivery').value,
      '',
      ...items.map(i => '• ' + i.name + ' (' + i.detail + ') x' + i.qty + ' — ' + aed(i.price * i.qty)),
      '',
      'Total: ' + aed(cartTotal()),
      'Please confirm final price and delivery.',
    ];
    open('https://wa.me/923012481127?text=' + encodeURIComponent(lines.join('\n')), '_blank');
    toast('Opening WhatsApp with your order');
  });

  renderCart(false);
}
