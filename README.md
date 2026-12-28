# DesertRose Perfumes — Premium Website

Dubai ki oud aur perfume house ki premium website. Gehra charcoal-brown rang,
sirf ek gold accent, cream text, heading mein Arabic touch (عطر), English UI.

## Khaas features

- **Pinned scroll-zoom hero** — full-screen asal oud bottle tasveer, scroll par
  camera zoom aur headline fade.
- **Perfume Builder (Blend Bar)** — base notes chunein (Oud, Saffron, Leather,
  Amber, Taif Rose, White Musk, Sandalwood, Vanilla — har note ke saath Arabic
  naam aur AED price), size chunein (30 / 50 / 100 ml), intensity slider
  (Soft se Bold tak). Bottle visual par blend ka naam, notes ki list, size aur
  intensity live badalta hai, glow intensity ke saath barhta hai, aur price
  AED mein live calculate hoti hai. Helper text halat ke hisab se badalta hai
  (kam az kam 2 notes, zyada se zyada 5). "Add my blend to cart" button.
- **Collection rail** — 8 perfumes asal tasveeron ke saath, drag + arrows,
  family filters (All / Oud / Floral / Warm & Amber), har card par Add button.
  Demo price label saaf likha hai.
- **Cart drawer** — slide-over bag, quantity steppers (+/−), remove, live total,
  nav badge live update aur bump animation, toast messages.
- **Order form** — naam, city, delivery; bag ki live summary ke saath order
  WhatsApp (923012481127) par bheja jata hai. Saaf note: final price house
  confirm karega, demo prices hain.
- Marquee strip, sticky slim nav jo scroll par shrink/blur hoti hai, bara
  typographic footer, scroll reveal, mobile responsive, reduced-motion support.

## Files

- `index.html` — page structure
- `styles.css` — saara design (palette, hero, builder, rail, drawer, mobile)
- `app.js` — builder price logic, collection, cart, drawer, WhatsApp order
- `assets/` — 12 asal tasveerein (hero, blend bottle, 8 perfumes, atelier,
  bakhoor), sab compress ki hui (max 1200px, JPEG quality ~80)

## Price logic (demo, AED)

Blend price = size base (30ml: 180, 50ml: 260, 100ml: 420)
+ notes ki qeemat × size factor (0.7 / 1 / 1.7)
+ intensity extra ((intensity − 1) × 15), qareebi 5 par round.

## Rabta

- WhatsApp order: 923012481127
- Email (footer): aibcsuleman2105@gmail.com

## Chalana

Koi build nahi chahiye — `index.html` browser mein kholein, ya local server:
`python3 -m http.server` is folder mein chala kar page kholein.
