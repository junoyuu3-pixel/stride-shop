/* STRIDE demo store — original catalog data */

const SIZES = ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'];

const PRODUCTS = [
  {
    id: 'p1', name: 'Aero Runner 01', cat: 'Running', badge: 'SALE',
    price: 139, compareAt: 169, img: 'assets/01.svg', rating: 4.8, reviewCount: 36,
    colors: ['Chalk / Flame', 'Stone / Gum'],
    desc: 'A light, springy daily runner with a breathable knit upper and a warm, grippy outsole. Built to disappear on your feet and show up for every morning mile.',
    details: 'Knit upper with reinforced heel. Foam midsole with 8 mm drop. Rubber outsole with multi-directional lugs. Weight: 245 g (US 9). Machine-washable laces.'
  },
  {
    id: 'p2', name: 'Night Court', cat: 'Basketball', badge: 'NEW',
    price: 149, img: 'assets/02.svg', rating: 4.7, reviewCount: 21,
    colors: ['Black / Volt', 'Black / Grey'],
    desc: 'A court-ready silhouette with a padded collar, a locked-in midfoot and a tough herringbone grip for the last quarter.',
    details: 'Synthetic leather upper with mesh panels. Padded ankle collar. Rubber cupsole with herringbone traction. Weight: 380 g (US 9).'
  },
  {
    id: 'p3', name: 'Cloud Walker', cat: 'Running', badge: '',
    price: 129, img: 'assets/03.svg', rating: 4.9, reviewCount: 48,
    colors: ['Fog / Mint', 'Fog / Stone'],
    desc: 'The softest neutral trainer in the line: pillow-soft foam, a wide stable base and a sock-like collar for all-day comfort.',
    details: 'Engineered mesh upper. Compression-molded foam midsole. Padded sock liner. Weight: 255 g (US 9).'
  },
  {
    id: 'p4', name: 'Retro 88', cat: 'Lifestyle', badge: '',
    price: 119, img: 'assets/04.svg', rating: 4.6, reviewCount: 32,
    colors: ['Navy / Red', 'Navy / Cream'],
    desc: 'A low-top classic reissued in deep navy with a bright red stripe — the pair that works with everything from denim to tailoring.',
    details: 'Suede and mesh upper. Vintage-style gum rubber sole. Cushioned insole. Weight: 320 g (US 9).'
  },
  {
    id: 'p5', name: 'Dune Low', cat: 'Lifestyle', badge: 'SALE',
    price: 99, compareAt: 129, img: 'assets/05.svg', rating: 4.5, reviewCount: 18,
    colors: ['Sand / Brown', 'Sand / Cream'],
    desc: 'Warm sand suede over a chunked gum sole. An easy everyday pair for slower days.',
    details: 'Suede upper with tonal stitching. Chunky gum outsole. Removable cushioned insole. Weight: 340 g (US 9).'
  },
  {
    id: 'p6', name: 'Storm Trail', cat: 'Running', badge: 'NEW',
    price: 159, img: 'assets/06.svg', rating: 4.7, reviewCount: 15,
    colors: ['Storm Grey / Navy'],
    desc: 'A weather-tough trail runner with an aggressive outsole and a protective toe bumper. For the days the road ends.',
    details: 'Ripstop upper with TPU overlays. Rock plate underfoot. 4 mm lugs, sticky rubber. Weight: 310 g (US 9).'
  },
  {
    id: 'p7', name: 'Ember Low', cat: 'Lifestyle', badge: '',
    price: 109, img: 'assets/07.svg', rating: 4.4, reviewCount: 11,
    colors: ['Burgundy / Orange', 'Burgundy / Cream'],
    desc: 'Deep burgundy suede with an ember-orange stripe. A quiet pair with one loud detail.',
    details: 'Suede upper. Vulcanized rubber sole. Padded collar. Weight: 330 g (US 9).'
  },
  {
    id: 'p8', name: 'Frost Runner', cat: 'Running', badge: 'NEW',
    price: 129, img: 'assets/08.svg', rating: 4.8, reviewCount: 27,
    colors: ['Ice White / Blue', 'Ice White / Grey'],
    desc: 'A crisp, clean trainer in ice white with a cool blue stripe. Fast-looking even when you are just grabbing coffee.',
    details: 'Lightweight mesh upper. Foam midsole with 8 mm drop. Durable rubber outsole. Weight: 235 g (US 9).'
  },
  {
    id: 'p9', name: 'Olive Trail', cat: 'Running', badge: '',
    price: 139, img: 'assets/09.svg', rating: 4.6, reviewCount: 20,
    colors: ['Olive / Gold', 'Olive / Bark'],
    desc: 'An olive-green trail pair with a gold accent stripe and a lugged sole that digs in on loose ground.',
    details: 'Ripstop upper with suede overlays. EVA midsole. 4 mm lugged rubber. Weight: 300 g (US 9).'
  },
  {
    id: 'p10', name: 'Pulse High', cat: 'Basketball', badge: 'NEW',
    price: 159, img: 'assets/10.svg', rating: 4.7, reviewCount: 14,
    colors: ['Pink / Purple', 'Pink / Cream'],
    desc: 'A high-top court shoe in soft pink with a purple midsole. Big presence, locked-in ankle support.',
    details: 'Synthetic leather upper. High padded collar. Cupsole with pivot circle. Weight: 395 g (US 9).'
  }
];

const REVIEW_POOL = [
  { name: 'Marcus T.', date: 'Nov 18, 2026', stars: 5, text: 'True to size and insanely comfortable. Wore them straight out of the box for a 5k — zero break-in.' },
  { name: 'Aisha K.', date: 'Nov 9, 2026', stars: 5, text: 'The colour is even better in person. Clean stitching, solid sole, feels premium for the price.' },
  { name: 'Daniel R.', date: 'Oct 27, 2026', stars: 4, text: 'Great pair. Slightly narrow at the toe for wide feet, so maybe size up half.' },
  { name: 'Lena M.', date: 'Oct 15, 2026', stars: 5, text: 'Bought these for my partner and now I want a pair. Packaging was lovely too.' },
  { name: 'Tom H.', date: 'Sep 30, 2026', stars: 4, text: 'Good grip, stable heel. Laces are a bit long but that is an easy fix.' },
  { name: 'Priya S.', date: 'Sep 22, 2026', stars: 5, text: 'Second pair from STRIDE and still impressed. Shipping was quick and the box arrived intact.' },
  { name: 'Jonas W.', date: 'Aug 14, 2026', stars: 4, text: 'Light and breathable — perfect for summer. Wish the stripe came in more colours.' },
  { name: 'Mia L.', date: 'Jul 3, 2026', stars: 5, text: 'My new everyday pair. Goes with everything and barely needs breaking in.' }
];

const BLOGS = [
  {
    id: 'b1', title: 'How to keep your sneakers looking fresh',
    date: 'Nov 20, 2026', img: 'assets/01.svg',
    excerpt: 'Five small habits — from laces to soles — that double the life of any pair.',
    body: [
      'A good pair of sneakers can last years. Most of them die early for one of three reasons: dirty mesh, crushed midsoles, or a heel counter that was yanked on and off a hundred times.',
      'Start with the basics: air-dry after rain (never on a radiator), stuff the shoe with paper to hold its shape, and clean the mesh every couple of weeks with a soft brush and lukewarm water.',
      'For the outsole, a toothbrush and a drop of dish soap gets most of the grime out. For suede, skip water entirely — a suede brush and eraser does the job without wrecking the nap.',
      'Finally, rotate two pairs. No single shoe likes being worn every day; giving the foam a day to recover is the cheapest way to extend its life.'
    ]
  },
  {
    id: 'b2', title: 'The rise of the everyday runner',
    date: 'Nov 6, 2026', img: 'assets/08.svg',
    excerpt: 'Why the softest, most forgiving shoes are quietly taking over the street.',
    body: [
      'Performance running shoes used to live on the track. Over the last few years, they have moved into offices, airports and coffee queues — and the reason is simple: people walk more than they used to.',
      'The everyday runner takes the things that make a shoe comfortable for 10 km and trims the things that only matter for 10 km at race pace: aggressive rocker, stiff plate, featherweight upper.',
      'What is left is a wide, stable base, a forgiving foam and a breathable knit — which happens to be exactly what you want for a long day on your feet.',
      'Our Cloud Walker was designed around that exact brief. If you want one pair for the walk to work, the gym and the weekend, it is the pair to start with.'
    ]
  },
  {
    id: 'b3', title: 'Inside the STRIDE drop calendar',
    date: 'Oct 24, 2026', img: 'assets/02.svg',
    excerpt: 'How we plan colourways, when restocks land, and how to never miss a launch.',
    body: [
      'We drop new colourways on the first Friday of every month, and restock core sizes every second Friday. It keeps things honest: no endless sales, no dumping old stock on unsuspecting customers.',
      'Seasonal palettes are locked four months ahead. The rule is simple — every new colourway must work with at least three of the base colourways, so a pair you bought in spring still pairs cleanly with the winter drop.',
      'Want first access? Join the newsletter at the bottom of the page — subscribers get the drop calendar a week early, plus a code for 10% off their first order.',
      'That is it. No countdown timers, no fake queues. Just a plan you can set your calendar by.'
    ]
  }
];

function byId(id) { return PRODUCTS.find(p => p.id === id); }
function money(n) { return '$' + n.toFixed(2); }
function reviewsFor(p) {
  const i = p.id.charCodeAt(1) - 49;
  return [REVIEW_POOL[i % 8], REVIEW_POOL[(i + 3) % 8], REVIEW_POOL[(i + 5) % 8]];
}
