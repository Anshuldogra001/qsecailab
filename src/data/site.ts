// Lab-wide settings and text. Edit the values; keep the shape.

export const lab = {
  shortName: 'QSecAI',
  name: 'Quantum Security & AI-Driven Cybersecurity Lab',
  focus: 'Post-Quantum Security',
  tagline: 'Building security that outlasts quantum computers.',
  department: 'Department of Computer Science and Engineering',
  institute: 'Indian Institute of Technology (BHU) Varanasi',
  instituteShort: 'IIT (BHU) Varanasi',
  addressLines: [
    'Department of Computer Science and Engineering',
    'Indian Institute of Technology (BHU) Varanasi',
    'Varanasi, Uttar Pradesh, India',
  ],
  email: 'awaneesh.cse@iitbhu.ac.in',
  // A map link, not an embedded map (no third-party calls on page load).
  mapUrl:
    'https://www.openstreetmap.org/search?query=Indian%20Institute%20of%20Technology%20(BHU)%20Varanasi',
  description:
    'QSecAI is a research group in the Department of Computer Science and Engineering at IIT (BHU) Varanasi. We design and formally analyse quantum-safe protocols for 5G and 6G networks, and study how AI can both strengthen security and be attacked.',
  headId: 'awaneesh-kumar-yadav',
};

// HERO IMAGE
// When a group photo is available, put it in src/assets/photos/ and set
// heroPhoto to its file name, e.g. 'group-2027.jpg'. The emblem artwork is
// then replaced by the photo, with a dark overlay so the text stays readable.
// heroPhotoAlt describes the photo for screen readers.
export const hero = {
  heroPhoto: '' as string,
  heroPhotoAlt: '',
  heroPhotoCredit: '',
};

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Team', href: '/team/' },
  { label: 'News', href: '/news/' },
];

export const footerColumns = [
  {
    title: 'Research',
    links: [
      { label: 'Research themes', href: '/research/' },
      { label: 'Publications', href: '/publications/' },
      { label: 'Projects', href: '/projects/' },
    ],
  },
  {
    title: 'Lab',
    links: [
      { label: 'Team', href: '/team/' },
      { label: 'News', href: '/news/' },
      { label: 'Join the lab', href: '/join/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'Faculty page', href: 'https://iitbhu.ac.in/dept/cse/people/awaneeshcse' },
      { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=mXumRPcAAAAJ&hl=en' },
      { label: 'ORCID', href: 'https://orcid.org/0000-0002-2924-0361' },
      { label: 'DBLP', href: 'https://dblp.org/pid/270/0766' },
      { label: 'RSS feed', href: '/rss.xml' },
    ],
  },
];
