import type { APIRoute } from 'astro';
import { getPublications, toBibtex, uniqueKeys } from '../lib/publications';

// "Download all (.bib)": every publication as one BibTeX file.
export const GET: APIRoute = async () => {
  const pubs = await getPublications();
  const keys = uniqueKeys(pubs);
  const header = `% QSecAI Lab, IIT (BHU) Varanasi: publications (${pubs.length} entries)\n% Generated from the lab website data.\n\n`;
  const body = pubs.map((p) => toBibtex(p, keys)).join('\n\n') + '\n';
  return new Response(header + body, {
    headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' },
  });
};
