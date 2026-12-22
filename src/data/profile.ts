export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  note: string;
  copyValue: string;
  accent: 'cyan' | 'violet' | 'pink' | 'amber' | 'emerald';
  external?: boolean;
  featured?: boolean;
}

export interface FocusTab {
  id: string;
  label: string;
  eyebrow: string;
  heading: string;
  summary: string;
  points: string[];
  tags: string[];
}

export interface TerminalTab {
  id: string;
  filename: string;
  langLabel: string;
  code: string;
}

export const PROFILE = {
  name: 'Mayank Kashyap',
  firstName: 'Mayank',
  initials: 'MK',
  role: 'MBBS Intern',
  hospital: 'Sharda Hospital',
  location: 'Greater Noida, India',
  timezone: 'Asia/Kolkata',
  primaryDomain: 'doctormayank.com',
  primaryUrl: 'https://doctormayank.com',
  secondaryDomain: 'mayankkashyap.in',
  secondaryUrl: 'https://mayankkashyap.in',
    email: 'mynkkashyap@gmail.com',
  researchGateUrl:
    'https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119',
  photoUrl: 'https://medscience.in/_astro/mayank_ZEBszQ.webp',

  tagline:
    'Navigating clinical rotations at Sharda Hospital while crafting fast, cosmic-clean web experiences with Astro and Cloudflare Pages.',
  status: 'Active on Rotations · Open to Collabs',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'primary-domain',
    label: 'Primary Domain',
    handle: 'doctormayank.com',
    href: 'https://doctormayank.com',
    note: 'Cloudflare Pages',
    copyValue: 'https://doctormayank.com',
    accent: 'cyan',
    external: false,
  },
  {
    id: 'secondary-domain',
    label: 'Companion Site',
    handle: 'mayankkashyap.in',
    href: 'https://mayankkashyap.in',
    note: 'Personal Web Space',
    copyValue: 'https://mayankkashyap.in',
    accent: 'violet',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'mynkkashyap@gmail.com',
    href: 'mailto:mynkkashyap@gmail.com',
    note: 'Direct Inbox',
    copyValue: 'mynkkashyap@gmail.com',
    accent: 'emerald',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@mynkkashyap',
    href: 'https://github.com/mynkkashyap',
    note: 'Code & Experiments',
    copyValue: 'https://github.com/mynkkashyap',
    accent: 'violet',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@mayankk0205',
    href: 'https://instagram.com/mayankk0205',
    note: 'Campus & Life',
    copyValue: 'https://instagram.com/mayankk0205',
    accent: 'pink',
    external: true,
  },
    {
    id: 'researchgate',
    label: 'ResearchGate',
    handle: 'Mayank Kashyap — Scientific Contributions',
    href: 'https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119',
    note: 'Publications & Cross-Sectional Research',
    copyValue:
      'https://www.researchgate.net/scientific-contributions/Mayank-Kashyap-2313129119',
    accent: 'emerald',
    external: true,
    featured: true,
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    handle: 'drmayankkk',
    href: 'https://www.snapchat.com/add/drmayankkk',
    note: 'Quick Updates',
    copyValue: 'drmayankkk',
    accent: 'amber',
    external: true,
  },
];



export const FOCUS_TABS: FocusTab[] = [
  {
    id: 'clinical',
    label: 'Clinical',
    eyebrow: 'Sharda Hospital · Greater Noida',
    heading: 'Hands-on MBBS Internship & Ward Learning',
    summary:
      'Building clinical intuition day by day through bedside medicine, structured history-taking, and clear patient communication across hospital rotations.',
    points: [
      'Acute observation and case presentation workflows',
      'Evidence-grounded study notes and differential thinking',
      'Bridging practical medical communication with digital clarity',
    ],
    tags: ['MBBS Intern', 'Sharda Hospital', 'Clinical Practice', 'Patient First'],
  },
  {
    id: 'tech',
    label: 'Tech & Web',
    eyebrow: 'Astro + Edge Architecture',
    heading: 'Zero-Bloat Websites Deployed on Cloudflare',
    summary:
      'Exploring static-first frontend engineering to ship clean personal hubs and medical web utilities that load instantaneously on any connection.',
    points: [
      'Component-driven static builds with Astro',
      'Global edge delivery and headers via Cloudflare Pages',
      'Accessible dark/light design systems using native CSS tokens',
    ],
    tags: ['Astro', 'Cloudflare Pages', 'TypeScript', 'Static First'],
  },
  {
    id: 'digital',
    label: 'Spaces',
    eyebrow: 'Two Domains · Open Network',
    heading: 'Connected Corners Across the Web',
    summary:
      'From clinical identity at doctormayank.com to personal projects across mayankkashyap.in and GitHub, every handle stays easy to reach.',
    points: [
      'doctormayank.com — primary clinical & portfolio hub',
      'mayankkashyap.in — companion domain & experiments',
      'Direct reach via email, GitHub, Instagram, and Snapchat',
    ],
    tags: ['doctormayank.com', 'mayankkashyap.in', '@mynkkashyap', 'drmayankkk'],
  },
];

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'config',
    filename: 'astro.config.mjs',
    langLabel: 'ESM Config',
    code: `import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://doctormayank.com',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});`,
  },
  {
    id: 'doctor',
    filename: 'doctor.ts',
    langLabel: 'Identity Module',
    code: `export const intern = {
  name: 'Mayank Kashyap',
  role: 'MBBS Intern',
  hospital: 'Sharda Hospital, Greater Noida',
  domains: ['doctormayank.com', 'mayankkashyap.in'],
  email: 'mynkkashyap@gmail.com',
  socials: {
    github: 'mynkkashyap',
    instagram: 'mayankk0205',
    snapchat: 'drmayankkk',
  },
} as const;`,
  },
  {
    id: 'deploy',
    filename: 'deploy.sh',
    langLabel: 'Cloudflare Pages',
    code: `# Install dependencies & build static output
npm install
npm run build

# Optional direct CLI deploy to Cloudflare Pages
npx wrangler pages deploy dist \\
  --project-name=doctormayank`,
  },
];
