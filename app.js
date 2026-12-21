/* Giocolori site. Product data mirrors catalog-data.json: keep prices and links in index.html in sync. */
(function () {
'use strict';

var CATALOG = {
 "products": {
  "vkkbto": {
   "category": "bundles",
   "ages": "2-6",
   "pages": 103,
   "title_it": "Activity Starter Bundle (4 Pack)",
   "title_en": "Activity Starter Bundle (4 Packs)",
   "desc_it": "103 pagine di attività stampabili: Busy Book, pregrafismo, forbici e dinosauri in un unico pacchetto.",
   "desc_en": "103 printable activity pages: Busy Book, pre-writing tracing, scissor skills, and dinosaurs in one bundle.",
   "badge_it": "Più conveniente",
   "badge_en": "Best Value"
  },
  "coloring-mega-bundle": {
   "category": "bundles",
   "ages": "3-6",
   "pages": 300,
   "title_it": "Mega Bundle Disegni da Colorare (6 Temi)",
   "title_en": "Kids Coloring Mega Bundle (6 Themes)",
   "desc_it": "Tutti e 6 gli album da 50 pagine: Natale, Befana, Dinosauri, Oceano, Inverno e Capodanno. A4 e US Letter.",
   "desc_en": "All 6 full 50-page packs: Christmas, La Befana, Dinosaurs, Ocean, Winter, and New Year. A4 and US Letter.",
   "badge_it": "300 Pagine · 6 Temi",
   "badge_en": "300 Pages · 6 Themes"
  },
  "chqyn": {
   "category": "activity",
   "ages": "2-3",
   "pages": 28,
   "title_it": "My First Busy Book, Livello 1",
   "title_en": "My First Busy Book, Level 1",
   "desc_it": "28 pagine di giochi di abbinamento, colori, forme e prime parole per i più piccoli, senza schermi.",
   "desc_en": "28 pages of matching, colors, shapes, and early concepts for toddlers, completely screen-free.",
   "badge_it": "Bestseller Montessori",
   "badge_en": "Montessori Favorite"
  },
  "heatfp": {
   "category": "activity",
   "ages": "3-4",
   "pages": 24,
   "title_it": "My Busy Book, Livello 2: Lettere e Numeri",
   "title_en": "My Busy Book, Level 2: Letters & Numbers",
   "desc_it": "24 pagine interattive per imparare alfabeto, conteggio e logica divertendosi a casa o in viaggio.",
   "desc_en": "24 interactive pages to practice the alphabet, counting, and early logic at home or on the go.",
   "badge_it": "Lettere e Numeri",
   "badge_en": "Letters & Numbers"
  },
  "wcmrv": {
   "category": "activity",
   "ages": "4-6",
   "pages": 26,
   "title_it": "Giò's Dinosaur Activity Book",
   "title_en": "Giò's Dinosaur Activity Book",
   "desc_it": "26 pagine tra labirinti, conta e colora, ritaglio e giochi logici con i dinosauri amici di Giò.",
   "desc_en": "26 pages of mazes, count-and-color, cutting games, and logic puzzles with Giò's friendly dinosaurs.",
   "badge_it": "Attività Dinosauri",
   "badge_en": "Dinosaur Activities"
  },
  "qnfang": {
   "category": "activity",
   "ages": "2-4",
   "pages": 20,
   "title_it": "Ocean Animals Busy Book, Livello 1",
   "title_en": "Ocean Animals Busy Book, Level 1",
   "desc_it": "20 pagine stampabili sugli animali del mare per allenare memoria, forme e motricità fine.",
   "desc_en": "20 printable ocean-themed pages to build matching skills, shapes, and fine motor coordination."
  },
  "mekasx": {
   "category": "activity",
   "ages": "2-4",
   "pages": 28,
   "title_it": "Nuvola Tracing Pack (Pregrafismo)",
   "title_en": "Nuvola Tracing Pack (Pre-Writing)",
   "desc_it": "28 schede graduali di pregrafismo con linee grandi e chiare per preparare la mano alla scrittura.",
   "desc_en": "28 progressive pre-writing tracing sheets with big, clear paths to build early pencil confidence."
  },
  "pspdl": {
   "category": "activity",
   "ages": "4-6",
   "pages": 23,
   "title_it": "Giò Pencil Control, Livello 2",
   "title_en": "Giò Pencil Control, Level 2",
   "desc_it": "23 schede di controllo della matita per perfezionare curve, zig-zag e precisione prima della primaria.",
   "desc_en": "23 pencil control worksheets to master curves, zig-zags, and steady hand movement before school."
  },
  "dwlxdu": {
   "category": "activity",
   "ages": "4-6",
   "pages": 21,
   "title_it": "Giò Scissor Skills, Livello 2",
   "title_en": "Giò Scissor Skills, Level 2",
   "desc_it": "21 schede sicure e progressive per imparare a ritagliare linee dritte, onde e forme semplici.",
   "desc_en": "21 safe, progressive cutting worksheets to practice straight lines, waves, and simple shapes."
  },
  "vgawlj": {
   "category": "seasonal",
   "ages": "3-6",
   "pages": 19,
   "title_it": "Kind Hearts Valentine Activity Pack",
   "title_en": "Kind Hearts Valentine Activity Pack",
   "desc_it": "19 pagine di attività e biglietti sulla gentilezza e l'amicizia, perfette per casa e scuola dell'infanzia.",
   "desc_en": "19 pages of kindness and friendship activities and crafts, ideal for home and preschool classrooms."
  },
  "nkqaidy": {
   "category": "seasonal",
   "ages": "3-6",
   "pages": 50,
   "title_it": "La Befana: 50 Disegni da Colorare",
   "title_en": "La Befana Coloring Pages (50 Pages)",
   "desc_it": "50 disegni con una Befana sempre dolce e sorridente, contorni extra spessi e forme grandi.",
   "desc_en": "50 pages featuring a kind, smiling La Befana with extra-thick outlines and big, simple shapes.",
   "badge_it": "Speciale 6 Gennaio",
   "badge_en": "Italian Epiphany"
  },
  "winter-coloring-pages": {
   "category": "coloring",
   "ages": "3-6",
   "pages": 50,
   "title_it": "Inverno: 50 Disegni da Colorare",
   "title_en": "Winter Coloring Pages (50 Pages)",
   "desc_it": "50 pagine invernali con neve, animali e giochi all'aperto, ideali da dicembre fino a febbraio.",
   "desc_en": "50 cozy winter scenes with snowmen, animals, and winter play, great from December through February.",
   "badge_it": "Senza simboli natalizi",
   "badge_en": "All-Winter Theme"
  },
  "capodanno-coloring-pages": {
   "category": "seasonal",
   "ages": "3-6",
   "pages": 50,
   "title_it": "Buon Anno 2027: 50 Disegni da Colorare",
   "title_en": "Happy New Year 2027 Coloring Pages",
   "desc_it": "50 scene allegre tra fuochi d'artificio, palloncini e feste in famiglia per aspettare il nuovo anno.",
   "desc_en": "50 joyful scenes with fireworks, balloons, and family celebrations to welcome the new year."
  },
  "hqtjfs": {
   "category": "coloring",
   "ages": "3-6",
   "pages": 50,
   "title_it": "Dinosauri Simpatici: 50 Disegni da Colorare",
   "title_en": "Cute Dinosaur Coloring Pages (50 Pages)",
   "desc_it": "50 dinosauri sorridenti disegnati con linee spesse e ampi spazi bianchi, perfetti per pastelli e pennarelli.",
   "desc_en": "50 smiling dinosaurs drawn with bold outlines and wide open spaces for crayons and markers."
  },
  "wigwtr": {
   "category": "coloring",
   "ages": "3-6",
   "pages": 50,
   "title_it": "Animali dell'Oceano: 50 Disegni da Colorare",
   "title_en": "Ocean Animals Coloring Pages (50 Pages)",
   "desc_it": "50 pagine con balene, delfini, tartarughe e pesciolini allegri da stampare quante volte vuoi.",
   "desc_en": "50 pages of friendly whales, dolphins, sea turtles, and reef friends ready to print anytime."
  },
  "liioma": {
   "category": "seasonal",
   "ages": "3-6",
   "pages": 50,
   "title_it": "Natale: 50 Disegni da Colorare",
   "title_en": "Christmas Coloring Pages (50 Pages)",
   "desc_it": "50 disegni natalizi semplici e festosi con Babbo Natale, renne e alberelli per bambini dai 3 ai 6 anni.",
   "desc_en": "50 festive, easy-to-color Christmas scenes with Santa, reindeer, and trees for ages 3 to 6."
  }
 },
 "samples": [
  {
   "id": "befana",
   "img": "assets/samples/sample-01-befana.webp",
   "title_it": "La Befana riempie le calze",
   "title_en": "La Befana Filling Stockings",
   "pack_it": "Album La Befana (50 pagine)",
   "pack_en": "La Befana Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/nkqaidy"
  },
  {
   "id": "winter",
   "img": "assets/samples/sample-02-winter.webp",
   "title_it": "Pupazzo di neve d'inverno",
   "title_en": "Classic Winter Snowman",
   "pack_it": "Album Inverno (50 pagine)",
   "pack_en": "Winter Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/winter-coloring-pages"
  },
  {
   "id": "busybook",
   "img": "assets/samples/sample-07-busybook.webp",
   "title_it": "Attività Montessori: Busy Book Livello 1",
   "title_en": "Montessori Activity: Busy Book Level 1",
   "pack_it": "My First Busy Book, Livello 1 (28 pagine)",
   "pack_en": "My First Busy Book, Level 1 (28 pages)",
   "url": "https://giocolori.gumroad.com/l/chqyn"
  },
  {
   "id": "dinosaur",
   "img": "assets/samples/sample-03-dinosaur.webp",
   "title_it": "T-Rex che saluta",
   "title_en": "Friendly Waving T-Rex",
   "pack_it": "Album Dinosauri (50 pagine)",
   "pack_en": "Cute Dinosaur Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/hqtjfs"
  },
  {
   "id": "ocean",
   "img": "assets/samples/sample-04-ocean.webp",
   "title_it": "Balena che salta nell'oceano",
   "title_en": "Breaching Ocean Whale",
   "pack_it": "Album Animali dell'Oceano (50 pagine)",
   "pack_en": "Ocean Animals Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/wigwtr"
  },
  {
   "id": "newyear",
   "img": "assets/samples/sample-05-newyear.webp",
   "title_it": "Fuochi d'artificio di Capodanno",
   "title_en": "New Year Fireworks Night Sky",
   "pack_it": "Album Buon Anno 2027 (50 pagine)",
   "pack_en": "New Year 2027 Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/capodanno-coloring-pages"
  },
  {
   "id": "christmas",
   "img": "assets/samples/sample-06-christmas.webp",
   "title_it": "Babbo Natale che saluta",
   "title_en": "Waving Santa Claus",
   "pack_it": "Album Natale (50 pagine)",
   "pack_en": "Christmas Coloring Pack (50 pages)",
   "url": "https://giocolori.gumroad.com/l/liioma"
  }
 ]
};

var I18N = {
 "en": {
  "title": "Giocolori: Printable Coloring Pages & Busy Books for Kids 2-6",
  "desc": "Printable coloring pages and busy books for ages 2 to 6. Extra-thick outlines, A4 and US Letter PDFs, instant download. Try 6 free sample pages.",
  "skip": "Skip to content",
  "nav_label": "Main navigation",
  "lang_label": "Choose language",
  "home": "Giocolori home",
  "nav_catalog": "Catalog",
  "nav_preview": "Preview",
  "nav_free": "Freebie",
  "nav_faq": "FAQ",
  "nav_store": "Gumroad Store",
  "eyebrow": "Screen-free printables for little hands",
  "h1a": "Print today.",
  "h1b": "Color, cut, play.",
  "lead": "Coloring pages and busy books with big, friendly shapes for ages 2 to 6. Download the PDF, print the page you need, and print it again whenever you like.",
  "pill1": "Extra-thick outlines",
  "pill2": "A4 + US Letter",
  "pill3": "Instant PDF",
  "pill4": "Ages 2-6",
  "cta_cat": "Explore the catalog",
  "cta_free": "Get 6 free pages",
  "hero_alt": "A fan of Giocolori covers and coloring pages",
  "cat_h": "Choose your next activity",
  "cat_p": "16 printable packs. Secure checkout on Gumroad, prices in US dollars.",
  "filters": "Filter by category",
  "f_all": "All",
  "f_bundles": "Bundles",
  "f_activity": "Activity & Busy Books",
  "f_coloring": "Coloring Packs",
  "f_seasonal": "Seasonal",
  "buy": "Buy on Gumroad",
  "newtab": "(opens in a new tab)",
  "amz_tag": "Coming soon on Amazon",
  "amz_h": "Busy Books Level 1 and Level 2, in paperback",
  "amz_p": "The paperback editions are currently in review. You do not have to wait: the instant printable editions are ready on Gumroad today.",
  "amz_1": "Printable Level 1",
  "amz_2": "Printable Level 2",
  "pv_h": "Preview inside",
  "pv_p": "Flip through 7 real Giocolori sample pages. Swipe, use the arrows or tap a thumbnail.",
  "pv_region": "Sample page viewer",
  "prev": "Previous page",
  "next": "Next page",
  "prev_s": "Prev",
  "next_s": "Next",
  "thumbs": "Page thumbnails",
  "pv_from": "This page belongs to",
  "pv_buy": "See the pack on Gumroad",
  "pv_free": "Or try the free pages",
  "fr_tag": "$0 on Gumroad",
  "fr_h": "Get 6 Free Sample Pages",
  "fr_p": "Try before you buy. Print a few pages and see how your child gets on with our thick outlines.",
  "fr_1": "6 pages from 4 packs: Christmas, Ocean, Dinosaurs and La Befana",
  "fr_2": "A4 and US Letter formats",
  "fr_3": "Instant PDF download on Gumroad",
  "fr_4": "$0, no credit card needed",
  "fr_cta": "Download the free pages",
  "fr_alt": "Cover of the free Giocolori coloring pages sample",
  "faq_h": "Questions parents ask",
  "q1": "How do I print at home?",
  "a1": "Every pack includes A4 and US Letter PDFs that work on any standard home printer. The pages are ink-friendly to print in black and white.",
  "q2": "When do I receive the files?",
  "a2": "Right away. You can download them as soon as checkout on Gumroad is complete, and you also receive an email receipt.",
  "q3": "What ages are they designed for?",
  "a3": "Coloring packs are made for ages 3 to 6, with extra-thick outlines. Busy Books and activity packs cover ages 2 to 6 across Level 1 and Level 2. Each card shows its own age range.",
  "q4": "Can teachers use them in the classroom?",
  "a4": "Yes. They work well in preschool and kindergarten, as well as for printing at home for your own children or your class.",
  "q5": "Is checkout safe, and which currencies work?",
  "a5": "Checkout is handled securely by Gumroad, with card, Apple Pay or PayPal. Currency conversion is automatic.",
  "foot_tag": "Printable coloring and activity pages for curious little hands.",
  "foot_nav": "Footer navigation"
 },
 "it": {
  "title": "Giocolori: disegni da colorare e Busy Book stampabili 2-6 anni",
  "desc": "Disegni da colorare e Busy Book stampabili per bambini dai 2 ai 6 anni. Contorni extra spessi, PDF A4 e US Letter, download immediato. 6 pagine gratis.",
  "skip": "Vai al contenuto",
  "nav_label": "Navigazione principale",
  "lang_label": "Scegli la lingua",
  "home": "Home Giocolori",
  "nav_catalog": "Catalogo",
  "nav_preview": "Sfoglia",
  "nav_free": "Gratis",
  "nav_faq": "Domande",
  "nav_store": "Negozio Gumroad",
  "eyebrow": "Stampabili senza schermi per piccole mani",
  "h1a": "Stampi oggi.",
  "h1b": "Colorano, ritagliano, giocano.",
  "lead": "Disegni da colorare e Busy Book con forme grandi e simpatiche, per bambini dai 2 ai 6 anni. Scarichi il PDF, stampi la pagina che ti serve e la ristampi quando vuoi.",
  "pill1": "Contorni extra spessi",
  "pill2": "A4 + US Letter",
  "pill3": "PDF immediato",
  "pill4": "Età 2-6",
  "cta_cat": "Scopri il catalogo",
  "cta_free": "Scarica 6 pagine gratis",
  "hero_alt": "Un ventaglio di copertine e pagine da colorare Giocolori",
  "cat_h": "Scegli la prossima attività",
  "cat_p": "16 pacchetti stampabili. Pagamento sicuro su Gumroad, prezzi in dollari USA.",
  "filters": "Filtra per categoria",
  "f_all": "Tutti",
  "f_bundles": "Pacchetti",
  "f_activity": "Attività e Busy Book",
  "f_coloring": "Album da colorare",
  "f_seasonal": "Stagionali",
  "buy": "Acquista su Gumroad",
  "newtab": "(si apre in una nuova scheda)",
  "amz_tag": "In arrivo su Amazon",
  "amz_h": "Busy Book Livello 1 e Livello 2, in versione cartacea",
  "amz_p": "Le edizioni cartacee sono attualmente in revisione. Non serve aspettare: le edizioni stampabili sono già disponibili oggi su Gumroad.",
  "amz_1": "Livello 1 stampabile",
  "amz_2": "Livello 2 stampabile",
  "pv_h": "Sfoglia le pagine",
  "pv_p": "Sfoglia 7 vere pagine di esempio Giocolori. Scorri con il dito, usa le frecce o tocca una miniatura.",
  "pv_region": "Visore delle pagine di esempio",
  "prev": "Pagina precedente",
  "next": "Pagina successiva",
  "prev_s": "Indietro",
  "next_s": "Avanti",
  "thumbs": "Miniature delle pagine",
  "pv_from": "Questa pagina fa parte di",
  "pv_buy": "Vedi il pacchetto su Gumroad",
  "pv_free": "Oppure prova le pagine gratis",
  "fr_tag": "$0 su Gumroad",
  "fr_h": "Scarica 6 pagine gratis",
  "fr_p": "Prova prima di acquistare. Stampa qualche pagina e guarda come si trova il tuo bambino con i nostri contorni spessi.",
  "fr_1": "6 pagine da 4 album: Natale, Oceano, Dinosauri e Befana",
  "fr_2": "Formati A4 e US Letter",
  "fr_3": "Download immediato del PDF su Gumroad",
  "fr_4": "$0, senza carta di credito",
  "fr_cta": "Scarica le pagine gratis",
  "fr_alt": "Copertina delle pagine da colorare Giocolori in omaggio",
  "faq_h": "Le domande dei genitori",
  "q1": "Come si stampa a casa?",
  "a1": "Ogni pacchetto include i PDF in formato A4 e US Letter, adatti a qualsiasi normale stampante di casa. Le pagine si stampano bene anche in bianco e nero, senza sprecare inchiostro.",
  "q2": "Quando ricevo i file?",
  "a2": "Subito. Puoi scaricarli appena completi il pagamento su Gumroad e ricevi anche la ricevuta via email.",
  "q3": "Per che età sono pensati?",
  "a3": "Gli album da colorare sono pensati per i 3-6 anni, con contorni extra spessi. Busy Book e pacchetti di attività coprono dai 2 ai 6 anni, tra Livello 1 e Livello 2. Ogni scheda indica la sua fascia di età.",
  "q4": "Si possono usare a scuola o in classe?",
  "a4": "Sì. Sono ottimi per la scuola dell’infanzia e anche da stampare a casa per i propri figli o per la propria classe.",
  "q5": "Il pagamento è sicuro? Quali valute accettate?",
  "a5": "Il pagamento è gestito in modo sicuro da Gumroad, con carta, Apple Pay o PayPal. La conversione della valuta è automatica.",
  "foot_tag": "Pagine da colorare e attività stampabili per piccole mani curiose.",
  "foot_nav": "Navigazione a piè di pagina"
 }
};

var KEY = 'giocolori_lang';
var lang = 'en';
var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function valid(v) { return v === 'it' || v === 'en'; }

function detectLang() {
  var q = new URLSearchParams(window.location.search).get('lang');
  if (valid(q)) return q;
  try {
    var saved = window.localStorage.getItem(KEY);
    if (valid(saved)) return saved;
  } catch (e) { /* storage blocked */ }
  var nav = (navigator.language || '').toLowerCase();
  return window.location.hostname.endsWith('.it') || nav.indexOf('it') === 0 ? 'it' : 'en';
}

function applyLang(next) {
  lang = next;
  var t = I18N[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $('meta[name="description"]').content = t.desc;
  $('meta[property="og:title"]').content = t.title;
  $('meta[property="og:description"]').content = t.desc;
  $('meta[property="og:locale"]').content = lang === 'it' ? 'it_IT' : 'en_US';
  $('meta[property="og:locale:alternate"]').content = lang === 'it' ? 'en_US' : 'it_IT';
  $$('[data-i18n]').forEach(function (el) { el.textContent = t[el.dataset.i18n]; });
  $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  $$('[data-i18n-alt]').forEach(function (el) { el.alt = t[el.dataset.i18nAlt]; });
  $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  $$('.card').forEach(function (card) {
    var p = CATALOG.products[card.dataset.slug];
    var title = p['title_' + lang];
    var values = {
      title: title,
      buyname: title,
      desc: p['desc_' + lang],
      badge: p['badge_' + lang],
      ages: (lang === 'it' ? 'Età ' : 'Ages ') + p.ages,
      pages: p.pages + (lang === 'it' ? ' pagine' : ' pages')
    };
    $$('[data-f]', card).forEach(function (el) { el.textContent = values[el.dataset.f]; });
    $('[data-f-alt]', card).alt = title;
  });
  renderPage();
}

$$('.lang button').forEach(function (button) {
  button.addEventListener('click', function () {
    var next = button.dataset.lang;
    try { window.localStorage.setItem(KEY, next); } catch (e) { /* storage blocked */ }
    // The query string outranks storage, so keep it in step with the choice.
    var url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      try { window.history.replaceState(null, '', url); } catch (e) { /* file preview */ }
    }
    applyLang(next);
  });
});

/* Catalog filters */
$$('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    var f = tab.dataset.filter;
    $$('.tab').forEach(function (b) { b.setAttribute('aria-pressed', String(b === tab)); });
    $$('.card').forEach(function (card) { card.hidden = f !== 'all' && card.dataset.category !== f; });
  });
});

// iOS Safari only applies :active when a touchstart listener exists.
document.addEventListener('touchstart', function () {}, { passive: true });

/* Card tilt, desktop pointers only */
$$('.card-in').forEach(function (card) {
  card.addEventListener('pointermove', function (ev) {
    if (ev.pointerType !== 'mouse' || !finePointer.matches || reduced.matches) return;
    var r = card.getBoundingClientRect();
    var x = (ev.clientX - r.left) / r.width;
    var y = (ev.clientY - r.top) / r.height;
    card.style.setProperty('--rx', ((0.5 - y) * 7).toFixed(2) + 'deg');
    card.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
    card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  });
  card.addEventListener('pointerleave', function () {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });
});

/* Page flipper */
var index = 0;
var book = $('#book');
var page = $('#page');
var leaf = null;

function renderPage() {
  var s = CATALOG.samples[index];
  page.src = s.img;
  page.alt = s['title_' + lang];
  $('#pv-title').textContent = s['title_' + lang];
  $('#pv-pack').textContent = s['pack_' + lang];
  $('#pv-link').href = s.url;
  $('#counter').textContent = (index + 1) + ' / ' + CATALOG.samples.length;
  $$('.thumb').forEach(function (b, i) {
    b.setAttribute('aria-current', String(i === index));
    b.setAttribute('aria-label', CATALOG.samples[i]['title_' + lang]);
  });
}

function go(target, dir) {
  var n = CATALOG.samples.length;
  var next = (target + n) % n;
  if (next === index) return;
  if (leaf) { leaf.remove(); leaf = null; }
  var oldSrc = page.getAttribute('src');
  index = next;
  renderPage();
  var strip = $('.thumbs');
  var active = $$('.thumb')[index];
  strip.scrollTo({ left: active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2 });
  if (reduced.matches || !page.animate) return;

  // Forward: the old page turns away. Backward: the new page turns back in.
  var forward = dir > 0;
  leaf = document.createElement('div');
  leaf.className = 'leaf';
  leaf.setAttribute('aria-hidden', 'true');
  var img = document.createElement('img');
  img.alt = '';
  img.src = forward ? oldSrc : CATALOG.samples[index].img;
  leaf.appendChild(img);
  book.appendChild(leaf);
  if (!forward) page.src = oldSrc;
  var flat = { transform: 'rotateY(0deg)', opacity: 1 };
  var turned = { transform: 'rotateY(-105deg)', opacity: 0 };
  var current = leaf;
  var anim = leaf.animate(forward ? [flat, turned] : [turned, flat],
    { duration: 520, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });
  anim.onfinish = function () {
    if (leaf !== current) return;
    page.src = CATALOG.samples[index].img;
    current.remove();
    leaf = null;
  };
}

$('#prev').addEventListener('click', function () { go(index - 1, -1); });
$('#next').addEventListener('click', function () { go(index + 1, 1); });
$$('.thumb').forEach(function (b) {
  b.addEventListener('click', function () {
    var i = Number(b.dataset.i);
    go(i, i > index ? 1 : -1);
  });
});
book.addEventListener('keydown', function (ev) {
  if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(index - 1, -1); }
  if (ev.key === 'ArrowRight') { ev.preventDefault(); go(index + 1, 1); }
});
var start = null;
book.addEventListener('pointerdown', function (ev) { start = { x: ev.clientX, y: ev.clientY }; });
book.addEventListener('pointercancel', function () { start = null; });
window.addEventListener('pointerup', function (ev) {
  if (!start) return;
  var dx = ev.clientX - start.x;
  var dy = ev.clientY - start.y;
  start = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});

applyLang(detectLang());
})();
