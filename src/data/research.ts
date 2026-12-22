export interface ResearchPublication {
  id: string;
  title: string;
  role: string;
  studyType: string;
  setting: string;
  journal?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  publishedDate?: string; // ISO YYYY-MM for schema.org
  displayDate?: string;
  doi?: string;
  doiUrl?: string;
  researchUrl: string;
  summary: string;
  topics: string[];
  citation: string;
}

export const RESEARCH_PROFILE = {
  platform: 'ResearchGate',
  label: 'Scientific Contributions',
  url: 'https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119',
} as const;

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    id: 'cervical-cancer-awareness-gbn-2025',
    title:
      'Awareness of Cervical Cancer Among Adult Females in the Urban Resettlement Area of Gautam Buddh Nagar District: A Cross-Sectional Study',
    role: 'Contributing Author',
    studyType: 'Cross-Sectional Study',
    setting: 'Urban Resettlement Area, Gautam Buddh Nagar District, Uttar Pradesh, India',
    journal: 'JAMP',
    volume: '7',
    issue: '3',
    pages: '90-94',
    publishedDate: '2025-05',
    displayDate: 'May 2025',
    doi: '10.47009/jamp.2025.7.3.18',
    doiUrl: 'https://doi.org/10.47009/jamp.2025.7.3.18',
    researchUrl: RESEARCH_PROFILE.url,
    summary:
      'Community-based cross-sectional study evaluating awareness of cervical cancer among adult women residing in an urban resettlement area of Gautam Buddh Nagar district.',
    topics: [
      'Cervical Cancer',
      'Public Health',
      'Cross-Sectional Study',
      'Gautam Buddh Nagar',
    ],
    citation:
      '"Awareness of Cervical Cancer Among Adult Females in the Urban Resettlement Area of Gautam Buddh Nagar District: A Cross-Sectional Study." JAMP. May 2025;7(3):90-94. doi:10.47009/jamp.2025.7.3.18 (Contributor: Mayank Kashyap — https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119)',
  },
];
