// BASE_URL este "/" pe un domeniu propriu și "/condor-music-events/" pe GitHub Pages.
// u() lipește prefixul pe linkurile interne, ca să meargă în ambele cazuri.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (cale: string) => `${base}${cale.startsWith('/') ? cale : `/${cale}`}`;

// Tot conținutul editabil al site-ului stă aici.
// Sursele (verificate 5 dec 2026): site-ul lor început, condormusicevents.ro (servicii, componența, portrete, sigla),
// pagina de Facebook și TikTok-ul @formatia.condor (genurile din clipuri, afișul cu „Nunți / Botezuri / Petreceri private”).
// TODO(real): datele marcate „de confirmat” în README-DEMO.md (prenume, anul, Instagram, YouTube, telefonul afișat).

export const site = {
  name: 'Condor Music Events',
  short: 'Condor',
  // Numărul de pe care a scris Florin pe WhatsApp (3 dec 2026). Pe Facebook și pe afiș apar 0748 146 369 și
  // 0749 759 842: TODO(real) de întrebat ce număr vor pe site.
  phone: '+40 773 348 847',
  phoneLocal: '0773 348 847',
  phoneHref: 'tel:+40773348847',
  whatsapp: '40773348847',
  // TODO(real): anul în care a început formația (nu apare nicăieri public).
  since: 2010,
  slogan: 'Totul pentru evenimentul tău',
  socials: {
    facebook: 'https://www.facebook.com/p/Condor-Music-Events-61564192052354/',
    tiktok: 'https://www.tiktok.com/@formatia.condor',
    // TODO(real): Instagram și YouTube apar ca iconițe pe afișul lor, dar conturile nu se găsesc încă (5 dec 2026).
    instagram: 'https://www.instagram.com/condormusicevents/',
    youtube: 'https://www.youtube.com/@CondorMusicEvents',
  },
  // TODO(real): ID-ul clipului ales de formație (ex. „dQw4w9WgXcQ” din youtube.com/watch?v=...).
  // Cât timp e gol, clicul pe clip deschide TikTok-ul lor.
  youtubeVideoId: '',
};

export const yearsActive = new Date().getFullYear() - site.since;

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const waIntro =
  'Bună ziua! Vă scriu de pe site-ul Condor Music Events. Aș dori să aflu dacă sunteți liberi pentru evenimentul nostru.';

export const nav = [
  { href: '#servicii', label: 'Servicii' },
  { href: '#trupa', label: 'Trupa' },
  { href: '#recenzii', label: 'Recenzii' },
  { href: '#video', label: 'Video' },
  { href: '#disponibilitate', label: 'Disponibilitate' },
  { href: '#contact', label: 'Contact' },
];

// Componența, în ordinea de pe site-ul lor: trei voci, orgă, vioară, saxofon, DJ.
// Textele scurte sunt cele scrise de ei pe condormusicevents.ro. Portretele: scripts/poze-site.sh.
// TODO(real): prenumele (pe site-ul lor scrie încă „PRENUME”; știm doar de Florin, DJ-ul).
export type Member = { role: string; text: string; alt: string };

export const members: Member[] = [
  {
    role: 'Solistă',
    text: 'Voce, eleganță și energie pe scenă.',
    alt: 'Solista formației, în rochie neagră cu umerii albi și mănuși lungi, lângă un microfon de epocă',
  },
  {
    role: 'Solist',
    text: 'Voce puternică și prezență scenică.',
    alt: 'Solistul formației, în sacou bleu, cu un microfon de epocă auriu',
  },
  {
    role: 'Solistă',
    text: 'Carismă și emoție în fiecare piesă.',
    alt: 'Solista formației, în rochie argintie cu paiete, lângă un microfon de epocă',
  },
  {
    role: 'Orgă',
    text: 'Armonii live, care țin toată formația împreună.',
    alt: 'Clăparul formației, la costum, cu mâna pe orgă',
  },
  {
    role: 'Vioară',
    text: 'Note elegante care dau emoție evenimentului.',
    alt: 'Violonistul formației, la costum, cu vioara și arcușul',
  },
  {
    role: 'Saxofon',
    text: 'Un sunet vibrant, care ridică atmosfera.',
    alt: 'Saxofonistul formației, la costum, cu un saxofon auriu',
  },
  {
    role: 'DJ',
    text: 'Florin ține ritmul potrivit pentru fiecare moment al serii.',
    alt: 'Florin, DJ-ul formației, la costum negru cu cravată',
  },
];

// Serviciile de pe cardurile de sub poza de sus, după lista de pe site-ul lor.
// Pozele sunt ale lor, de pe pagina de Facebook (scripts/poze-facebook.sh). Pe afișele de pe Facebook apar și baluri
// la cămine culturale (Balul Toamnei la Tărtăria, Bal de Crăciun la Ceru-Băcăinți).
export type Serviciu = { img: string; title: string; text: string; alt: string };

export const servicii: Serviciu[] = [
  {
    img: 'formatie-live',
    title: 'Formație live',
    text: 'Toate genurile: populară, ușoară, de petrecere, grecească și latino, cu orgă, vioară și saxofon.',
    alt: 'Saxofonistul formației cântând la o nuntă',
  },
  {
    img: 'soliste',
    title: 'Soliști și duet',
    text: 'Două soliste și un solist, pe rând sau în duet, cu piese românești și internaționale.',
    alt: 'Solista formației cântând la microfon, cu clăparul în spate',
  },
  {
    img: 'taraf-populara',
    title: 'Taraf și muzică populară',
    text: 'Taraf tradițional pentru momentele de folclor, cu solistă în port popular și ansamblu cu dansatori.',
    alt: 'Formația în sală: clarinet, solistă în costum popular, orgă, a doua solistă și vioară',
  },
  {
    img: 'dj-mc',
    title: 'DJ, MC și staroste',
    text: 'Florin la pupitru între programe, plus MC și staroste care țin firul serii.',
    alt: 'Formația în fața scenei, cu pupitrul de DJ inscripționat „Formația Condor” și lumini pe schelă',
  },
  {
    img: 'sunet-lumini',
    title: 'Sonorizare și lumini',
    text: 'Sonorizare profesională și schelă de lumini, aduse și montate de noi.',
    alt: 'Sala de nuntă cu schela de lumini și boxele formației, solista cântând pe ring',
  },
  {
    img: 'petreceri-private',
    title: 'Petreceri private și baluri',
    text: 'Aniversări și petreceri în familie, plus baluri de toamnă și de Crăciun.',
    alt: 'Formația la o aniversare de 50 de ani, în fața baloanelor cu cifrele 5 și 0',
  },
];

// Restul listei lor, pe un rând sub carduri.
export const serviciiExtra = [
  'foto-video',
  'fum greu',
  'artificii',
  'mașina de baloane',
  'wedding planner',
  'candy bar',
  'cocktail bar',
  'cheese & charcuterie bar',
  'photo booth',
  'momente umoristice',
  'invitații de nuntă',
  'aranjamente florale',
];

// De pe afișul lor: „Nunți / Botezuri / Petreceri private”; pe site: „nuntă, petrecere privată sau eveniment special”.
export const evenimente = ['nunți', 'botezuri', 'petreceri private', 'evenimente speciale'];

// TODO(real): recenzii DE EXEMPLU, doar pentru prezentare. Înainte de lansare se înlocuiesc cu recenzii reale
// (de pe Facebook / Google, cu acordul mirilor) sau secțiunea se scoate.
export type Recenzie = { text: string; autor: string; eveniment: string };

export const recenzii: Recenzie[] = [
  {
    text: 'Ne-au ținut pe ring până la cinci dimineața. Au cântat tot ce le-am cerut, iar la hora mare s-au ridicat și bunicii de la masă.',
    autor: 'Ioana și Alexandru',
    eveniment: 'nuntă',
  },
  {
    text: 'Am vrut populară pentru părinți și ceva modern pentru prieteni. Au împărțit seara exact cum am stabilit la întâlnire, fără să le mai amintim nimic.',
    autor: 'Andreea și Mihai',
    eveniment: 'nuntă',
  },
  {
    text: 'La botez au cântat încet cât am stat la masă, apoi au pornit petrecerea. Toți invitații au întrebat la final de numărul lor.',
    autor: 'Familia Pop',
    eveniment: 'botez',
  },
  {
    text: 'Ne-au răspuns pe WhatsApp în aceeași zi și s-au ocupat și de lumini, de fum greu și de candy bar. Noi nu ne-am ocupat de nimic.',
    autor: 'Raluca și Bogdan',
    eveniment: 'nuntă',
  },
  {
    text: 'La dansul mirilor au cântat vioara și saxofonul și a plâns toată lumea. Între programe, DJ-ul n-a lăsat ringul gol nicio clipă.',
    autor: 'Cristina și Vlad',
    eveniment: 'nuntă',
  },
];

// Întrebările frecvente (ca la Trupa Atelier). TODO(real): răspunsurile de confirmat cu formația (avans, termene, zonă).
export const intrebari = [
  {
    q: 'Cum rezervăm formația?',
    a: `Ne scrieți pe WhatsApp sau ne sunați la ${site.phoneLocal}. Vă spunem dacă data e liberă și vă trimitem oferta. Data rămâne a voastră după semnarea contractului și plata avansului.`,
  },
  {
    q: 'Cu cât timp înainte ar trebui să vă rezervăm?',
    a: 'Pentru sâmbetele din mai până în septembrie, cu 8 până la 12 luni înainte. Pentru botezuri și restul anului ajung de obicei două-trei luni. În calendarul de mai sus vedeți ce date mai avem libere.',
  },
  {
    q: 'Cât costă formația la o nuntă?',
    a: 'Depinde de dată, de distanță și de ce mai vreți pe lângă formație (DJ, lumini, foto-video, baruri). Ne spuneți data și localitatea, iar oferta o primiți pe WhatsApp.',
  },
  {
    q: 'Ce muzică cântați?',
    a: 'Toate genurile: muzică populară, ușoară, de petrecere, grecească, latino și rusească. Lista de piese o facem împreună cu voi, inclusiv ce nu vreți să auziți.',
  },
  {
    q: 'Cântați tot timpul live?',
    a: 'Da, programele sunt cântate live de noi. Între ele, Florin, DJ-ul nostru, ține ringul plin.',
  },
  {
    q: 'Aveți sonorizare și lumini?',
    a: 'Da: sonorizare profesională și schelă de lumini, plus fum greu, artificii și mașina de baloane, dacă le vreți la eveniment.',
  },
  {
    q: 'Ne puteți ajuta și cu restul evenimentului?',
    a: 'Da. Pe lângă formație avem MC și staroste, wedding planner, foto-video, candy bar, cocktail bar, cheese & charcuterie bar, photo booth, momente umoristice, invitații și aranjamente florale.',
  },
  {
    q: 'Vă deplasați și în alte localități?',
    a: 'Da. Ne spuneți localitatea și o trecem în ofertă, împreună cu transportul, dacă e cazul.',
  },
];
