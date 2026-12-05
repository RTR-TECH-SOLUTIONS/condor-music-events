// Calendarul de disponibilitate, folosit pe pagina principală (doar citire) și în /admin (formația bifează datele).
import { busyDates } from '../data/disponibilitate';

const CHEIE = 'condor-disponibilitate-v1';

export const LUNI = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
];
export const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const ZILE_SCURT = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ', 'Du'];

type Stare = { adaugate: string[]; scoase: string[]; notite: Record<string, string> };

const citeste = (): Stare => {
  try {
    const s = JSON.parse(localStorage.getItem(CHEIE) || '');
    return { adaugate: s.adaugate ?? [], scoase: s.scoase ?? [], notite: s.notite ?? {} };
  } catch {
    return { adaugate: [], scoase: [], notite: {} };
  }
};

const scrie = (s: Stare) => localStorage.setItem(CHEIE, JSON.stringify(s));

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const dinIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const azi = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export function ocupate(): Set<string> {
  const s = citeste();
  const set = new Set(busyDates);
  s.adaugate.forEach((d) => set.add(d));
  s.scoase.forEach((d) => set.delete(d));
  return set;
}

export function seteaza(data: string, ocupat: boolean) {
  const s = citeste();
  const inLista = busyDates.includes(data);
  s.adaugate = s.adaugate.filter((d) => d !== data);
  s.scoase = s.scoase.filter((d) => d !== data);
  if (ocupat && !inLista) s.adaugate.push(data);
  if (!ocupat && inLista) s.scoase.push(data);
  if (!ocupat) delete s.notite[data];
  scrie(s);
}

export const notita = (data: string) => citeste().notite[data] ?? '';

export function seteazaNotita(data: string, text: string) {
  const s = citeste();
  if (text.trim()) s.notite[data] = text.trim();
  else delete s.notite[data];
  scrie(s);
}

export const reseteaza = () => localStorage.removeItem(CHEIE);

// „sâmbătă, 15 mai 2027”
export const dataLunga = (data: string) => {
  const d = dinIso(data);
  return `${ZILE[d.getDay()]}, ${d.getDate()} ${LUNI[d.getMonth()]} ${d.getFullYear()}`;
};

type Optiuni = {
  container: HTMLElement;
  an: number;
  luna: number;
  selectata?: string | null;
  mod: 'public' | 'admin';
  laClic: (data: string) => void;
};

// Desenează grila unei luni (luni → duminică) cu butoane pe zile.
export function deseneazaLuna({ container, an, luna, selectata, mod, laClic }: Optiuni) {
  const ocup = ocupate();
  const astazi = azi();
  const prima = new Date(an, luna, 1);
  const decalaj = (prima.getDay() + 6) % 7;
  const zileInLuna = new Date(an, luna + 1, 0).getDate();

  const grila = document.createElement('div');
  grila.className = 'cal-grila';
  grila.setAttribute('role', 'grid');

  ZILE_SCURT.forEach((z, i) => {
    const el = document.createElement('div');
    el.className = `cal-zi-nume${i >= 5 ? ' cal-weekend' : ''}`;
    el.setAttribute('role', 'columnheader');
    el.textContent = z;
    grila.append(el);
  });

  for (let i = 0; i < decalaj; i++) {
    const gol = document.createElement('div');
    gol.className = 'cal-gol';
    grila.append(gol);
  }

  for (let z = 1; z <= zileInLuna; z++) {
    const d = new Date(an, luna, z);
    const data = iso(d);
    const trecut = d < astazi;
    const esteOcupat = ocup.has(data);
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.data = data;
    b.className = 'cal-zi';
    if (trecut) b.classList.add('cal-trecut');
    else b.classList.add(esteOcupat ? 'cal-ocupat' : 'cal-liber');
    if (d.getDay() === 0 || d.getDay() === 6) b.classList.add('cal-weekend');
    if (data === iso(astazi)) b.classList.add('cal-azi');
    if (data === selectata) b.classList.add('cal-selectat');
    if (mod === 'admin' && notita(data)) b.classList.add('cal-cu-notita');

    const stare = trecut ? 'trecută' : esteOcupat ? 'ocupată' : 'liberă';
    b.setAttribute('aria-label', `${dataLunga(data)}: ${stare}`);
    b.innerHTML = `<span class="cal-nr">${z}</span><span class="cal-eticheta">${trecut ? '' : esteOcupat ? 'Ocupat' : 'Liber'}</span>`;

    if (trecut || (mod === 'public' && esteOcupat)) {
      b.disabled = mod === 'public' || trecut;
      if (mod === 'public' && esteOcupat) b.setAttribute('aria-disabled', 'true');
    }
    b.addEventListener('click', () => laClic(data));
    grila.append(b);
  }

  container.replaceChildren(grila);
}

// Următoarele sâmbete libere, pentru scurtături.
export function sambeteLibere(cate: number, dinData = azi()) {
  const ocup = ocupate();
  const d = new Date(dinData);
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
  const rez: string[] = [];
  for (let i = 0; i < 80 && rez.length < cate; i++) {
    const data = iso(d);
    if (!ocup.has(data)) rez.push(data);
    d.setDate(d.getDate() + 7);
  }
  return rez;
}
