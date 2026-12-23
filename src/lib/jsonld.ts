// Structured data (schema.org) for search engines.
import { lab } from '../data/site';
import { absoluteUrl } from './url';
import { doiUrl, typeLabels, type Pub } from './publications';

export function organizationLd(site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ResearchOrganization',
    name: `${lab.shortName}, ${lab.name}`,
    alternateName: lab.shortName,
    url: absoluteUrl('/', site),
    logo: absoluteUrl('/icon-512.png', site),
    email: lab.email,
    description: lab.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${lab.department}, ${lab.institute}`,
      addressLocality: 'Varanasi',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: lab.institute,
    },
    founder: { '@type': 'Person', name: 'Awaneesh Kumar Yadav', url: absoluteUrl('/team/awaneesh-kumar-yadav/', site) },
  };
}

export function personLd(
  site: URL | undefined,
  p: { name: string; position: string; institute: string; email: string; links: { url: string }[] },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name.replace(/^Dr\.\s*/, ''),
    honorificPrefix: 'Dr.',
    jobTitle: p.position,
    email: p.email,
    url: absoluteUrl('/team/awaneesh-kumar-yadav/', site),
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: 'Indian Institute of Technology (BHU) Varanasi',
      department: { '@type': 'Organization', name: 'Department of Computer Science and Engineering' },
    },
    memberOf: { '@type': 'ResearchOrganization', name: lab.shortName, url: absoluteUrl('/', site) },
    sameAs: p.links.map((l) => l.url),
  };
}

export function articleLd(site: URL | undefined, p: Pub) {
  const d = p.data;
  return {
    '@type': 'ScholarlyArticle',
    '@id': absoluteUrl(`/publications/#${p.id}`, site),
    headline: d.title,
    name: d.title,
    author: d.authors.map((a) => ({ '@type': 'Person', name: a })),
    ...(d.year ? { datePublished: String(d.year) } : {}),
    genre: typeLabels[d.type],
    isPartOf: { '@type': d.type === 'journal' ? 'Periodical' : d.type === 'chapter' ? 'Book' : 'Event', name: d.venue },
    ...(d.doi ? { sameAs: doiUrl(d.doi), identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: d.doi } } : {}),
  };
}

export function articleListLd(site: URL | undefined, pubs: Pub[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': pubs.map((p) => articleLd(site, p)),
  };
}
