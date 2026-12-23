import { getCollection, type CollectionEntry } from 'astro:content';

export type Pub = CollectionEntry<'publications'>;
export type PubType = Pub['data']['type'];

export const LAB_HEAD_NAME = 'Awaneesh Kumar Yadav';

export const typeLabels: Record<PubType, string> = {
  journal: 'Journal article',
  conference: 'Conference paper',
  chapter: 'Book chapter',
};
export const typePlural: Record<PubType, string> = {
  journal: 'Journal',
  conference: 'Conference',
  chapter: 'Book chapter',
};

/** All publications, newest first. Within a year, the order of the data file is kept. */
export async function getPublications(): Promise<Pub[]> {
  const all = await getCollection('publications');
  const index = new Map(all.map((p, i) => [p.id, i]));
  return [...all].sort((a, b) => {
    const ya = a.data.year ?? -1;
    const yb = b.data.year ?? -1;
    if (ya !== yb) return yb - ya;
    const ta = typeOrder(a.data.type);
    const tb = typeOrder(b.data.type);
    if (ta !== tb) return ta - tb;
    return (index.get(a.id) ?? 0) - (index.get(b.id) ?? 0);
  });
}

function typeOrder(t: PubType) {
  return t === 'journal' ? 0 : t === 'conference' ? 1 : 2;
}

export function doiUrl(doi: string) {
  return `https://doi.org/${doi}`;
}

/** "venue, vol. 23, no. 4, pp. 1–9, 2026" */
export function citationLine(p: Pub): string {
  const d = p.data;
  const parts: string[] = [];
  if (d.type === 'chapter') parts.push(`In ${d.venue}`);
  else parts.push(d.venue);
  if (d.publisher) parts.push(d.publisher);
  if (d.location) parts.push(d.location);
  if (d.volume) parts.push(`vol. ${d.volume}`);
  if (d.number) parts.push(`no. ${d.number}`);
  if (d.article) parts.push(`art. ${d.article}`);
  if (d.pages) parts.push(`pp. ${d.pages}`);
  return parts.join(', ');
}

// ---------------------------------------------------------------- BibTeX

const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'and', 'to', 'in', 'with', 'using', 'towards', 'toward']);

function asciiFold(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function surname(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts[parts.length - 1];
}

function bibKey(p: Pub): string {
  const first = asciiFold(surname(p.data.authors[0])).toLowerCase().replace(/[^a-z]/g, '');
  const word =
    asciiFold(p.data.title)
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .find((w) => w.length > 2 && !STOP.has(w)) ?? 'paper';
  return `${first}${p.data.year ?? ''}${word}`;
}

/** Name as "Last, First Middle" for BibTeX. */
function bibName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  const last = parts.pop()!;
  return `${last}, ${parts.join(' ')}`;
}

function esc(s: string) {
  // Escape characters that are special in LaTeX.
  return s
    .replace(/–/g, '--')
    .replace(/—/g, '---')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/_/g, '\\_');
}

export function toBibtex(p: Pub, keys?: Map<string, string>): string {
  const d = p.data;
  const kind = d.type === 'journal' ? 'article' : d.type === 'conference' ? 'inproceedings' : 'incollection';
  const fields: [string, string | undefined][] = [
    ['author', d.authors.map(bibName).join(' and ')],
    // Double braces keep the title's capitalisation (5G-AKA, ML-KEM...) in every style.
    ['title', `{${esc(d.title)}}`],
    [d.type === 'journal' ? 'journal' : 'booktitle', esc(d.venue)],
    ['publisher', d.publisher ? esc(d.publisher) : undefined],
    ['address', d.location ? esc(d.location) : undefined],
    ['volume', d.volume],
    ['number', d.number],
    ['pages', d.pages?.replace(/–/g, '--')],
    ['articleno', d.article],
    ['year', d.year?.toString()],
    ['note', d.note],
    ['doi', d.doi],
    ['url', d.doi ? doiUrl(d.doi) : undefined],
  ];
  const key = keys?.get(p.id) ?? bibKey(p);
  const body = fields
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`)
    .join(',\n');
  return `@${kind}{${key},\n${body}\n}`;
}

/** BibTeX keys that are unique across the whole list (adds a, b, c... on clashes). */
export function uniqueKeys(pubs: Pub[]): Map<string, string> {
  const counts = new Map<string, number>();
  for (const p of pubs) counts.set(bibKey(p), (counts.get(bibKey(p)) ?? 0) + 1);
  const seen = new Map<string, number>();
  const out = new Map<string, string>();
  for (const p of pubs) {
    const k = bibKey(p);
    if ((counts.get(k) ?? 0) > 1) {
      const n = seen.get(k) ?? 0;
      seen.set(k, n + 1);
      out.set(p.id, k + String.fromCharCode(97 + n));
    } else out.set(p.id, k);
  }
  return out;
}
