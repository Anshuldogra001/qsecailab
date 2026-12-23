import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export async function getThemes() {
  return (await getCollection('themes')).sort((a, b) => a.data.order - b.data.order);
}

export async function getThemeNames(): Promise<Record<string, string>> {
  const themes = await getThemes();
  return Object.fromEntries(themes.map((t) => [t.id, t.data.shortTitle]));
}

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

const groupOrder = { head: 0, phd: 1, ms: 2, alumni: 3 } as const;
export const groupLabels: Record<CollectionEntry<'people'>['data']['group'], string> = {
  head: 'Lab head',
  phd: 'PhD scholars',
  ms: 'MS / MTech (Research)',
  alumni: 'Alumni',
};

export async function getPeople() {
  return (await getCollection('people')).sort(
    (a, b) => groupOrder[a.data.group] - groupOrder[b.data.group] || a.data.order - b.data.order,
  );
}

export async function getCollaborators() {
  return (await getCollection('collaborators')).sort((a, b) => a.data.order - b.data.order);
}

/** Collaborating institutions, unique, in data order. */
export async function getInstitutions(): Promise<string[]> {
  const seen = new Set<string>();
  for (const c of await getCollaborators()) {
    for (const inst of c.data.institution.split(' / ')) seen.add(inst.trim());
  }
  return [...seen];
}

function dateKey(d: string) {
  return d.length === 7 ? d + '-00' : d;
}

export async function getNews() {
  return (await getCollection('news')).sort((a, b) => dateKey(b.data.date).localeCompare(dateKey(a.data.date)));
}

export async function getTalks() {
  return (await getCollection('talks')).sort((a, b) => dateKey(b.data.date).localeCompare(dateKey(a.data.date)));
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "Jul 2026" or "18 Jul 2026" */
export function formatDate(d: string, long = false): string {
  const [y, m, day] = d.split('-');
  const month = (long ? MONTHS_LONG : MONTHS)[Number(m) - 1];
  return day ? `${Number(day)} ${month} ${y}` : `${month} ${y}`;
}

/** Date object for RSS and machine-readable <time>. */
export function toDate(d: string): Date {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, day || 1));
}

export async function getProfile(id: string) {
  return getEntry('profiles', id);
}
