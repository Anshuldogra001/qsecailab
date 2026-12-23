// TEXT FOR THE 5G-AKA HANDSHAKE FIGURE
// ---------------------------------------------------------------------------
// All wording of the interactive figure lives here so it can be checked in
// one place. The figure is a simplified illustration; do not add performance
// numbers or key sizes.
// ---------------------------------------------------------------------------

export type Lane = 'ue' | 'sn' | 'hn';
export type ModeId = 'classical' | 'hybrid' | 'pq';

export const lanes: { id: Lane; label: string; sub: string }[] = [
  { id: 'ue', label: 'Device (UE)', sub: 'User equipment' },
  { id: 'sn', label: 'Serving network', sub: 'Network the device is attached to' },
  { id: 'hn', label: 'Home network', sub: 'Operator that holds the subscription' },
];

export interface Step {
  n: number;
  from: Lane;
  to: Lane;
  /** Plain-language name of the message */
  label: string;
  /** Protocol fields carried, shown in the monospace font */
  fields?: string;
  /** true for the step whose protection changes with the switch */
  changes?: boolean;
}

export const steps: Step[] = [
  { n: 1, from: 'ue', to: 'sn', label: 'Concealed subscriber identity', fields: 'SUCI', changes: true },
  { n: 2, from: 'sn', to: 'hn', label: 'Authentication request', fields: 'SUCI, serving network name' },
  { n: 3, from: 'hn', to: 'sn', label: 'Challenge', fields: 'RAND, AUTN, HXRES*' },
  { n: 4, from: 'sn', to: 'ue', label: 'Challenge to the device', fields: 'RAND, AUTN' },
  { n: 5, from: 'ue', to: 'sn', label: 'Response', fields: 'RES*' },
  { n: 6, from: 'sn', to: 'hn', label: 'Response forwarded', fields: 'RES*' },
  { n: 7, from: 'hn', to: 'sn', label: 'Success', fields: 'SUPI, K_SEAF' },
];

export interface Mode {
  id: ModeId;
  label: string;
  /** How the identity in step 1 is concealed */
  concealment: string;
  /** Short form shown on the diagram arrow */
  short: string;
  /** One-line explanation shown under the figure */
  explanation: string;
  /** Whether this mode is exposed to a future quantum computer */
  quantumExposed: boolean;
}

export const modes: Mode[] = [
  {
    id: 'classical',
    label: 'Classical',
    concealment: 'ECIES on elliptic curves',
    short: 'ECIES',
    explanation:
      'A future quantum computer could break the elliptic-curve step and reveal recorded identities.',
    quantumExposed: true,
  },
  {
    id: 'hybrid',
    label: 'Hybrid',
    concealment: 'ECIES combined with ML-KEM',
    short: 'ECIES + ML-KEM',
    explanation:
      'Breaking the elliptic-curve part alone is no longer enough: ML-KEM still protects the identity.',
    quantumExposed: false,
  },
  {
    id: 'pq',
    label: 'Post-quantum',
    concealment: 'ML-KEM',
    short: 'ML-KEM',
    explanation:
      'The identity is concealed with ML-KEM, which is designed to resist attacks by quantum computers.',
    quantumExposed: false,
  },
];

export const figure = {
  title: 'The 5G-AKA authentication handshake',
  intro:
    'When a phone joins a 5G network, it proves who it is without sending its permanent identity in the clear. Switch between the three versions to see which step changes when the handshake becomes quantum-safe.',
  switchLabel: 'Identity protection',
  changedLabel: 'Changes with the switch',
  // The caption. Text inside [[double brackets]] becomes a link to captionLinkPaper.
  caption:
    'Simplified illustration of 5G-AKA. Our papers go further, covering [[forward secrecy]], [[malicious serving networks]] and formal proofs.',
  captionLinkPaper: 'C10',
};
