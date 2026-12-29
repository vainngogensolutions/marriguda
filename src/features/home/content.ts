import type { Attraction, VillageEvent } from '../../types/content';
import shivannagudemReservoirImage from '../../assets/village/shivannagudem_reservoir.webp';
import kistarampallyReservoirImage from '../../assets/village/kistarampally_reservoir.jfif';
import gramaBharathiImage from '../../assets/grama_bharathi/gramabharathi.jpg';

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const attractions: Attraction[] = [
  {
    slug: 'Shivannagudem Reservoir',
    name: 'Shivannagudem Balancing Reservoir',
    category: 'Reservoir',
    description: 'The Shivannagudem Balancing Reservoir (also known as the Charlagudem Reservoir) is a major water storage project under construction near Shivannagudem (hamlet of Indurthy village) in Marriguda Mandal, Nalgonda district, Telangana.',
    image: shivannagudemReservoirImage,
    imageAlt: 'Shivannagudem Reservoir',
  },
  {
    slug: 'kistarampally Reservoir',
    name: 'Kistarampally Balancing Reservoir',
    category: 'Reservoir',
    description: 'The Shivannagudem Balancing Reservoir (also known as the Charlagudem Reservoir) is a major water storage project under construction near Shivannagudem (hamlet of Indurthy village) in Marriguda Mandal, Nalgonda district, Telangana.',
    image: kistarampallyReservoirImage,
    imageAlt: 'Kistarampally Reservoir',
  },
  {
    slug: 'Grama Bharathi',
    name: 'Grama Bharathi Aavasam (Acharya Nagarjuna Balura Awasam)',
    category: 'Aavasam',
    description: 'Acharya Nagarjuna Balura Awasam. Started in September 2007 under Grama Bharathi, this is a residential home and hostel supporting orphaned and economically disadvantaged students.',
    image: gramaBharathiImage,
    imageAlt: 'Grama Bharathi Aavasam entrance',
  },
];

export const villageEvents: VillageEvent[] = [
  {
    slug: 'seasonal-gathering',
    title: 'Seasonal gathering',
    dateLabel: 'Dates to be announced',
    category: 'Community',
    description: 'A chance to share food, music and stories as the season turns.',
    image: photo('photo-1511795409834-ef04bbd61622', 900),
    imageAlt: 'Long outdoor table set for a community celebration',
  },
  {
    slug: 'market-morning',
    title: 'Market morning',
    dateLabel: 'Check local listings',
    category: 'Local life',
    description: 'Meet local makers and discover the things grown and made nearby.',
    image: photo('photo-1488459716781-31db52582fe9', 900),
    imageAlt: 'Fresh seasonal produce arranged at a local market',
  },
];

export const faqs = [
  {
    question: 'When is a good time to visit?',
    answer:
      'Each season has its own pace. Check local weather and event notices before you travel.',
  },
  {
    question: 'How do I get around the village?',
    answer:
      'The village is best explored at a relaxed pace. Ask locally about routes and transport.',
  },
  {
    question: 'Can I take part in a community event?',
    answer:
      'Visitors are welcome at public events. Please check the event listing for current details.',
  },
] as const;
