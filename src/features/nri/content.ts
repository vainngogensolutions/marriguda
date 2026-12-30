import type { LucideIcon } from 'lucide-react';
import {
  BookOpenCheck,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Lightbulb,
  School,
  UsersRound,
} from 'lucide-react';
import madhuReddyPhoto from '../../assets/grama_bharathi/madhu-reddy.jpeg';

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export type NriContributor = {
  id: string;
  name: string;
  country: string;
  location: string;
  profession: string;
  contributionArea: string;
  biography: readonly string[];
  impactStats: readonly {
    value: string;
    label: string;
  }[];
  legacyLine: string;
  sections: readonly {
    title: string;
    points: readonly {
      title: string;
      description: string;
    }[];
  }[];
  photo: string;
  photoAlt: string;
  isSample: boolean;
  sources: readonly NriProfileSource[];
};

export type NriProfileSource = {
  label: string;
  publisher: string;
  summary: string;
  details: readonly string[];
  url: string;
};

export const nriContributors: NriContributor[] = [
  {
    id: 'madhu-reddy-gummakonda',
    name: 'Madhu Reddy Gummakonda',
    country: 'USA',
    location: 'Marriguda, Telangana · Hartford, Connecticut',
    profession: 'NRI philanthropist · humanitarian · education patron',
    contributionArea: 'Education, rural development, humanitarian welfare & Indian arts',
    biography: [
      "Sri Madhu Reddy Gummakonda is an inspiring NRI philanthropist whose unwavering commitment to humanity, education and community development has made him a source of pride for Marriguda village, Nalgonda district, Telangana. Despite establishing his professional life in the United States, he has remained deeply connected to his native village. For over three decades, he has dedicated his resources towards improving the lives of disadvantaged children, empowering rural youth, supporting economically weaker families and preserving India's rich spiritual and cultural heritage",
    ],
    impactStats: [
      { value: '30+ years', label: 'of reported community service' },
      { value: '44+ acres', label: 'in reported land donations' },
      { value: '15 students', label: 'supported with annual education costs' },
      { value: '$100,000', label: 'pledged for Indian music and dance' },
    ],
    legacyLine: 'Rooted in Marriguda. Reaching across the world. Dedicated to humanity.',
    sections: [
      {
        title: 'A Proud Son of Marriguda – A Lifetime of Selfless Seva',
        points: [
          {
            title: 'Education and child welfare',
            description:
              'He reportedly donated approximately 20 acres to Grama Bharathi in Marriguda and contributed to a 400-square-yard residential facility. The work supports food, shelter, education and rehabilitation for orphaned and underprivileged children.',
          },
          {
            title: 'Opening doors for students',
            description:
              'His reported education support includes annual sponsorship for 15 schoolchildren, help for talented students pursuing higher education, encouragement for rural youth, and three acres donated for a degree college.',
          },
          {
            title: 'Village development and family support',
            description:
              'He donated residential land for the Marriguda Gram Panchayat office and reportedly contributed an acre and construction support to Nalgonda Blind School in 1996. His housing assistance has reportedly reached up to ₹4.5 lakh for a deserving family.',
          },
          {
            title: 'Spiritual and cultural heritage',
            description:
              'His reported land donation of approximately 20 acres to the Hare Krishna organization supports the planned Mayura Kshetram. He has also contributed towards the Shivalayam temple in Marriguda, helping sustain the village’s spiritual and cultural life.',
          },
          {
            title: 'Indian arts on the world stage',
            description:
              'In December 2012, he established the Madhu Reddy Endowed Fund for Indian Music and Dance at Wesleyan University with a $100,000 pledge. The fund supports performances, academic initiatives and the university’s Navaratri Festival.',
          },
        ],
      },
    ],
    photo: madhuReddyPhoto,
    photoAlt: 'Portrait of Marriguda-born NRI contributor Madhu Reddy Gummakonda',
    isSample: false,
    sources: [],
  },
];

export type NriCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: 'orange' | 'green' | 'blue' | 'gold';
};

export const nriCategories: NriCategory[] = [
  {
    title: 'Education support',
    description: 'Learning resources, scholarships and brighter pathways for students.',
    icon: School,
    tone: 'orange',
  },
  {
    title: 'Healthcare initiatives',
    description: 'Community health, wellbeing and access to essential care.',
    icon: HeartPulse,
    tone: 'green',
  },
  {
    title: 'Infrastructure development',
    description: 'Thoughtful improvements to shared village facilities and spaces.',
    icon: Landmark,
    tone: 'blue',
  },
  {
    title: 'Temple & cultural activities',
    description: 'Celebrating living traditions, local arts and community gatherings.',
    icon: HeartHandshake,
    tone: 'gold',
  },
  {
    title: 'Youth development programs',
    description: 'Mentorship, skills and opportunities for the next generation.',
    icon: Lightbulb,
    tone: 'orange',
  },
  {
    title: 'Community welfare projects',
    description: 'Practical, community-led support for families across Marriguda.',
    icon: UsersRound,
    tone: 'green',
  },
];

export type NriProject = {
  id: string;
  name: string;
  year: string;
  contributor: string;
  impact: string;
  image: string;
  imageAlt: string;
  category: string;
};

export const nriProjects: NriProject[] = [
  {
    id: 'school-project',
    name: 'Project details coming soon',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Add verified outcomes and the community impact here.',
    image: photo('photo-1509062522246-3755977927d7', 900),
    imageAlt: 'Placeholder image for a future education project',
    category: 'Education',
  },
  {
    id: 'community-project',
    name: 'A community initiative to be shared',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Project goals and results will be added after verification.',
    image: photo('photo-1593113598332-cd288d649433', 900),
    imageAlt: 'Placeholder image for a future community development project',
    category: 'Community',
  },
  {
    id: 'village-project',
    name: 'More Marriguda stories ahead',
    year: 'Year to be added',
    contributor: 'Contributor to be confirmed',
    impact: 'Share the project’s reach and outcomes once they are confirmed.',
    image: photo('photo-1488521787991-ed7bbaae773c', 900),
    imageAlt: 'Placeholder image for a future village welfare project',
    category: 'Village welfare',
  },
];

export type NriRecognition = {
  id: string;
  name: string;
  country: string;
  contribution: string;
  image: string;
  imageAlt: string;
};

export const nriRecognitions: NriRecognition[] = [
  {
    id: 'recognition-education',
    name: 'Contributor name to be added',
    country: 'Country to be added',
    contribution: 'Recognition for supporting education and opportunity in Marriguda.',
    image: photo('photo-1500648767791-00dcc994a43e', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
  {
    id: 'recognition-culture',
    name: 'Honoree profile coming soon',
    country: 'Country to be added',
    contribution: 'A story of generosity, culture and connection will be shared here.',
    image: photo('photo-1534528741775-53994a69daeb', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
  {
    id: 'recognition-community',
    name: 'Community supporter to be named',
    country: 'Country to be added',
    contribution: 'Add a verified summary of this contribution and its community impact.',
    image: photo('photo-1506794778202-cad84cf45f1d', 240),
    imageAlt: 'Sample portrait placeholder for an NRI recognition profile',
  },
];

export const nriStats = [
  { value: 48, suffix: '+', label: 'NRI contributors' },
  { value: 12, suffix: '', label: 'Countries represented' },
  { value: 23, suffix: '', label: 'Development projects' },
  { value: 620, suffix: '+', label: 'Beneficiary families' },
] as const;

export const participationWays = [
  {
    title: 'Volunteer opportunities',
    description: 'Share your time, experience or specialist skills with a local initiative.',
    icon: HeartHandshake,
  },
  {
    title: 'Sponsorship programs',
    description: 'Help sustain a project, learning opportunity or community event.',
    icon: BookOpenCheck,
  },
  {
    title: 'Village development fund',
    description: 'Explore transparent, community-led ways to support village priorities.',
    icon: Landmark,
  },
  {
    title: 'Mentorship programs',
    description: 'Encourage young people through guidance, networks and shared knowledge.',
    icon: Lightbulb,
  },
];
