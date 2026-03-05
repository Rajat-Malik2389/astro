export interface SingingEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  category: string;
  rules: string[];
}

export const singingEvents: SingingEvent[] = [
  {
    id: 'city-voice-2026',
    title: 'City Voice Championship',
    date: '2026-04-19',
    venue: 'Grand Harmony Hall, Downtown',
    category: 'Solo Vocal (18+) ',
    rules: [
      'One performance song (max 4 minutes).',
      'Original key and style must be maintained.',
      'No explicit lyrics allowed.',
    ],
  },
  {
    id: 'junior-melody-cup',
    title: 'Junior Melody Cup',
    date: '2026-05-03',
    venue: 'Riverside Arts Center',
    category: 'Under 18',
    rules: [
      'Age proof required at check-in.',
      'Backing tracks must be submitted 48 hours prior.',
      'Performance duration: 3 minutes max.',
    ],
  },
  {
    id: 'duet-night-showcase',
    title: 'Duet Night Showcase',
    date: '2026-06-12',
    venue: 'Moonlight Arena',
    category: 'Duet (Open)',
    rules: [
      'Two participants per team only.',
      'Songs may be medley format up to 5 minutes.',
      'Live instruments are optional and must be declared during registration.',
    ],
  },
];
