// Application areas and methods, rebuilt from the lab's research map.
// `icon` names one of the line icons in src/components/AppIcon.astro.

export const researchIntro =
  'We design authentication and key agreement protocols, prove their security with formal tools, and plan how real networks can move to post-quantum cryptography without breaking what already works. Alongside, we study how AI can help defend networks and how AI systems themselves can be attacked.';

export const applicationAreas = [
  { label: 'UAV and drone security', icon: 'drone' },
  { label: 'Vehicular security (C-ITS)', icon: 'vehicle' },
  { label: 'Industrial IoT', icon: 'factory' },
  { label: 'Healthcare and IoMT', icon: 'health' },
  { label: 'Smart cities', icon: 'city' },
  { label: 'Maritime security', icon: 'ship' },
  { label: 'Space and satellite networks', icon: 'satellite' },
  { label: 'Smart grid', icon: 'grid' },
] as const;

export const methods = [
  {
    title: 'Formal verification',
    items: ['Scyther', 'AVISPA', 'ProVerif'],
  },
  {
    title: 'Classical cryptography',
    items: ['ECC', 'RSA', 'AES', 'Hash functions'],
  },
  {
    title: 'Post-quantum schemes',
    items: ['ML-KEM', 'ML-DSA', 'Falcon', 'SPHINCS+', 'HQC', 'BIKE', 'McEliece'],
  },
  {
    title: 'Quantum key distribution',
    items: ['BB84'],
  },
];
