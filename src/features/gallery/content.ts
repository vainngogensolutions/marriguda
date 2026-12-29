import localLandscapeImage from '../../assets/images.webp';
import modelSchoolImage from '../../assets/village/MODEL_SCHOOL.webp';
import modelSchool1Image from '../../assets/village/MODEL_SCHOOL_1.webp';
import modelSchool2Image from '../../assets/village/MODEL_SCHOOL_2.webp';
import modelSchool3Image from '../../assets/village/MODEL_SCHOOL_3.webp';
import groupPhotoImage from '../../assets/village/group_photo.jfif';
import shivannagudemReservoirImage from '../../assets/village/shivannagudem_reservoir.webp';
import oldBusstandImage from '../../assets/village/old-busstand.png';
import zphsImage from '../../assets/village/zphs.jfif';
import zphsSchoolImage from '../../assets/village/zphs-school.jpg';
import gramaBharathiImage from '../../assets/grama_bharathi/gramabharathi.jpg';
import buggaWaterfallsWaterImage from '../../assets/Bugga waterfalls_water.webp';
import buggaWaterfallsImage from '../../assets/bugga_waterfalls.webp';
import gramaBharathiMadhuReddyImage from '../../assets/grama_bharathi/grama_bharathi-madhu-reddy.jpg';
import sscBatchImage from '../../assets/village/1991-92-SSC-Batch.jpg';
import ssc9900Image from '../../assets/village/SSC-99-2000.jpeg';
import ssc9900FirstImage from '../../assets/village/SSC-99-2000-1.jpeg';
import sriRamulavariKalyanamImage from '../../assets/marriguda/Sri_Ramulavari_Kalyanam.webp';
import sarpanchAndMroImage from '../../assets/marriguda/sarpanch_and-mro.webp';
import ramalayamTeamImage from '../../assets/marriguda/Ramalayam_team.webp';
import zphsSchoolAndSarpanchImage from '../../assets/marriguda/marriguda_ZPHS_School-and-sarpanch.webp';
import mroApplicationFormImage from '../../assets/marriguda/marriguda_mro_application_form.webp';
import holiCelebrationImage from '../../assets/marriguda/marriguda_holi_celebration.webp';
import templeFestivalImage from '../../assets/marriguda/temple-festival.webp';
import shivalayamPoojaMadhuReddyImage from '../../assets/marriguda/Shivalayam_Pooja_Madhureddy.webp';
import shivalayamPoojaImage from '../../assets/marriguda/Shivalayam_Pooja.webp';
import shivalayamPoojaMadhuReddyAltImage from '../../assets/marriguda/Shivalayam_Pooja-Madhu-Reddy.webp';
import sarpanchTeamImage from '../../assets/marriguda/sarpanch-team.webp';
import pulsePolioDriveImage from '../../assets/marriguda/pulse-polio-drive.webp';
import madhuReddyRaghuReddyImage from '../../assets/marriguda/Madhu_Reddy-Raghu_Reddy.webp';
import gramaPanchayatImage from '../../assets/marriguda/grama_panchayat.webp';
import gramSabhaImage from '../../assets/marriguda/gram-sabha.webp';
import childMarriageAwarenessImage from '../../assets/marriguda/child-marriage-awareness.webp';
import bonaluCelebrationsImage from '../../assets/marriguda/bonalu-celebrations.webp';
import ambedkarCelebrationsImage from '../../assets/marriguda/ambedkar-celebrations.webp';
import templeConstructionImage from '../../assets/marriguda/temple-construction.webp';
import sriKantamaheshwaraTempleBhoomiPoojaImage from '../../assets/marriguda/sri-kantamaheshwara-temple-bhoomi-pooja.webp';
import sarampetHillImage from '../../assets/marriguda/sarampet-hill.webp';
import marrigudaSchoolReunionImage from '../../assets/marriguda/marriguda-school-reunion-1995-96.webp';
import marrigudaFelicititationImage from '../../assets/marriguda/marriguda_felicitation.webp';
import marrigudaVillageFelicititationImage from '../../assets/marriguda/marriguda-village-felicitation.webp';
import marrigudaGramPanchayatWelfareImage from '../../assets/marriguda/marriguda-gram-panchayat-welfare.webp';

export type GalleryCategory = 'highlights' | 'agriculture' | 'culture' | 'infrastructure';

export type GalleryImage = {
  id: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
};

export type GalleryGroup = {
  id: GalleryCategory;
  anchorId: string;
  title: string;
  description: string;
  eyebrow: string;
};

const image = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const galleryGroups: readonly GalleryGroup[] = [
  {
    id: 'highlights',
    anchorId: 'village-highlights',
    title: 'Village Highlights',
    eyebrow: 'Village life, together',
    description:
      'Featured moments from village development, Panchayat activities and the events that bring the community together.',
  },
  {
    id: 'agriculture',
    anchorId: 'agriculture-gallery',
    title: 'Agriculture Gallery',
    eyebrow: 'Rooted in the land',
    description:
      'Farming, crop cultivation, irrigation and the people whose knowledge helps the land thrive.',
  },
  {
    id: 'culture',
    anchorId: 'festivals-culture',
    title: 'Festivals & Culture',
    eyebrow: 'Traditions we share',
    description:
      'Village festivals, cultural celebrations, traditional events and community gatherings.',
  },
  {
    id: 'infrastructure',
    anchorId: 'infrastructure-development',
    title: 'Infrastructure Development',
    eyebrow: 'Building for tomorrow',
    description:
      'Roads and transport, schools, water facilities and the public projects that support daily life.',
  },
];

export const galleryImages: readonly GalleryImage[] = [
  {
    id: 'model-school',
    image: modelSchoolImage,
    alt: 'Model School in Marriguda',
    title: 'Model School',
    caption: 'A view of the Model School in Marriguda.',
    category: 'infrastructure',
  },
  {
    id: 'model-school-1',
    image: modelSchool1Image,
    alt: 'Model School campus in Marriguda',
    title: 'Model School campus',
    caption: 'A photograph from the Model School campus.',
    category: 'infrastructure',
  },
  {
    id: 'model-school-2',
    image: modelSchool2Image,
    alt: 'Model School building in Marriguda',
    title: 'Model School building',
    caption: 'A view of the Model School building.',
    category: 'infrastructure',
  },
  {
    id: 'model-school-3',
    image: modelSchool3Image,
    alt: 'Model School grounds in Marriguda',
    title: 'Model School grounds',
    caption: 'A photograph of the Model School grounds.',
    category: 'infrastructure',
  },
  {
    id: 'group-photo',
    image: marrigudaFelicititationImage,
    alt: 'Marriguda felicitation programme',
    title: 'Marriguda Felicitation',
    caption: 'A felicitation programme held in Marriguda.',
    category: 'highlights',
  },
  {
    id: 'marriguda-village-felicitation',
    image: marrigudaVillageFelicititationImage,
    alt: 'Marriguda village felicitation',
    title: 'Marriguda Village Felicitation',
    caption: 'A village felicitation event in Marriguda.',
    category: 'highlights',
  },
  {
    id: 'marriguda-gram-panchayat-welfare',
    image: marrigudaGramPanchayatWelfareImage,
    alt: 'Marriguda Gram Panchayat welfare programme',
    title: 'Marriguda Gram Panchayat Welfare',
    caption: 'A welfare programme organised by the Marriguda Gram Panchayat.',
    category: 'highlights',
  },
  {
    id: 'shivannagudem-reservoir',
    image: shivannagudemReservoirImage,
    alt: 'Shivannagudem Reservoir',
    title: 'Shivannagudem Reservoir',
    caption: 'The Shivannagudem Balancing Reservoir near Marriguda.',
    category: 'infrastructure',
  },
  {
    id: 'old-busstand',
    image: oldBusstandImage,
    alt: 'Old bus stand in Marriguda',
    title: 'Old bus stand',
    caption: 'A photograph of the old bus stand in Marriguda.',
    category: 'infrastructure',
  },
  {
    id: 'zphs',
    image: zphsImage,
    alt: 'ZPHS school in Marriguda',
    title: 'ZPHS Marriguda',
    caption: 'A photograph of ZPHS Marriguda.',
    category: 'infrastructure',
  },
  {
    id: 'zphs-school',
    image: zphsSchoolImage,
    alt: 'ZPHS school building in Marriguda',
    title: 'ZPHS school building',
    caption: 'A view of the ZPHS school building.',
    category: 'infrastructure',
  },
  {
    id: 'grama-bharathi',
    image: gramaBharathiImage,
    alt: 'Grama Bharathi Aavasam entrance',
    title: 'Grama Bharathi Aavasam',
    caption: 'The entrance to Grama Bharathi Aavasam.',
    category: 'highlights',
  },
  {
    id: 'bugga-waterfalls-water',
    image: buggaWaterfallsWaterImage,
    alt: 'Water at Bugga waterfalls',
    title: 'Bugga waterfalls',
    caption: 'A photograph from the Bugga waterfalls area.',
    category: 'highlights',
  },
  {
    id: 'bugga-waterfalls',
    image: buggaWaterfallsImage,
    alt: 'Bugga waterfalls in Marriguda',
    title: 'Bugga waterfalls landscape',
    caption: 'A view of the Bugga waterfalls landscape.',
    category: 'highlights',
  },
  {
    id: 'grama-bharathi-madhu-reddy',
    image: gramaBharathiMadhuReddyImage,
    alt: 'Grama Bharathi and Madhu Reddy',
    title: 'Grama Bharathi and Madhu Reddy',
    caption: 'A photograph of Grama Bharathi with Madhu Reddy.',
    category: 'highlights',
  },
  {
    id: 'ssc-batch-1991-92',
    image: sscBatchImage,
    alt: '1991-92 SSC batch group photograph',
    title: '1991-92 SSC Batch',
    caption: 'A group photograph from the 1991-92 SSC batch.',
    category: 'highlights',
  },
  {
    id: 'ssc-batch-1999-2000',
    image: ssc9900Image,
    alt: '1999-2000 SSC batch group photograph',
    title: 'SSC 1998-1999',
    caption: 'A group photograph from the 1998-1999 SSC batch.',
    category: 'highlights',
  },
  {
    id: 'ssc-batch-1999-2000-1',
    image: ssc9900FirstImage,
    alt: '1999-2000 SSC batch photograph',
    title: 'SSC 1998-1999',
    caption: 'Another photograph from the 1998-1999 SSC batch.',
    category: 'highlights',
  },
  {
    id: 'rice-cultivation',
    image: image('photo-1648102796336-0a5f2c417770'),
    alt: 'Illustrative farmers planting rice seedlings in a green paddy field',
    title: 'The work of a season',
    caption: 'Illustrative stock photography; replace with a Marriguda farming photo.',
    category: 'agriculture',
  },
  {
    id: 'crop-fields',
    image: image('photo-1464226184884-fa280b87c399'),
    alt: 'Illustrative fresh crops and vegetables',
    title: 'Cultivated with care',
    caption: 'A placeholder for crop cultivation and harvest stories.',
    category: 'agriculture',
  },
  {
    id: 'fields-at-sunrise',
    image: image('photo-1500382017468-9049fed747ef'),
    alt: 'Illustrative green fields in soft morning light',
    title: 'First light on the fields',
    caption: 'A placeholder for local fields and farmer success stories.',
    category: 'agriculture',
  },
  {
    id: 'local-harvest',
    image: image('photo-1488459716781-31db52582fe9'),
    alt: 'Illustrative fresh vegetables gathered for a market',
    title: 'A harvest to share',
    caption: 'A placeholder for produce, irrigation and local farming work.',
    category: 'agriculture',
  },
  {
    id: 'festival-lights',
    image: groupPhotoImage,
    alt: 'Marriguda village community group photo',
    title: 'A village celebration',
    caption: 'A local photograph from a Marriguda community gathering.',
    category: 'culture',
  },
  {
    id: 'marriguda-holi-celebration',
    image: holiCelebrationImage,
    alt: 'Holi celebration in Marriguda',
    title: 'Holi Celebration',
    caption: 'A colourful Holi celebration shared by the Marriguda community.',
    category: 'culture',
  },
  {
    id: 'colorful-celebration',
    image: image('photo-1533174072545-7a4b6ad7a6c3'),
    alt: 'Illustrative crowd celebrating together outdoors',
    title: 'Made for celebration',
    caption: 'A placeholder for village celebrations and cultural events.',
    category: 'culture',
  },
  {
    id: 'arts-gathering',
    image: image('photo-1501386761578-eac5c94b800a'),
    alt: 'Illustrative live music event with an audience',
    title: 'A shared rhythm',
    caption: 'A placeholder for local music, arts and traditional performances.',
    category: 'culture',
  },
  {
    id: 'friends-at-festival',
    image: image('photo-1517486808906-6ca8b3f04846'),
    alt: 'Illustrative group enjoying an outdoor community gathering',
    title: 'Together for the occasion',
    caption: 'A placeholder for traditional events and community gatherings.',
    category: 'culture',
  },
  {
    id: 'village-road',
    image: image('photo-1759738102800-0af1fc5cca5e'),
    alt: 'Illustrative paved pathway running through a green village',
    title: 'Paths that bring us closer',
    caption: 'A placeholder for locally photographed roads and transport projects.',
    category: 'infrastructure',
  },
  {
    id: 'school-learning',
    image: image('photo-1509062522246-3755977927d7'),
    alt: 'Illustrative classroom with students learning together',
    title: 'A place to learn',
    caption: 'A placeholder for Marriguda school and education facilities.',
    category: 'infrastructure',
  },
  {
    id: 'village-water',
    image: localLandscapeImage,
    alt: 'Illustrative lake and green landscape representing village water resources',
    title: 'Water for every season',
    caption: 'A placeholder for locally photographed water and irrigation facilities.',
    category: 'infrastructure',
  },
  {
    id: 'community-place',
    image: image('photo-1500530855697-b586d89ba3ee'),
    alt: 'Illustrative path through a quiet rural landscape',
    title: 'Places for everyday life',
    caption: 'A placeholder for public infrastructure and village development projects.',
    category: 'infrastructure',
  },
  {
    id: 'marriguda-school-reunion-1995-96',
    image: marrigudaSchoolReunionImage,
    alt: 'Marriguda school reunion for the 1995-96 batch',
    title: 'SSC 1995-1996',
    caption: 'A reunion photograph from the Marriguda school 1995-96 batch.',
    category: 'highlights',
  },
];

export const galleryShowcaseSlides = galleryGroups.map((group) => {
  const featuredPhoto = galleryImages.find((photo) => photo.category === group.id)!;
  return {
    id: group.id,
    image:
      group.id === 'highlights'
        ? groupPhotoImage
        : featuredPhoto.image.replace('w=1400', 'w=2200'),
    imageAlt: featuredPhoto.alt,
    eyebrow: group.eyebrow,
    title: group.title,
    description: group.description,
  };
});

const galleryPageShowcaseSlides = galleryGroups.map((group) => {
  const featuredPhoto = galleryImages.find((photo) => photo.category === group.id)!;
  return {
    id: group.id,
    image: featuredPhoto.image.replace('w=1400', 'w=2200'),
    imageAlt: featuredPhoto.alt,
    eyebrow: group.eyebrow,
    title: group.title,
    description: group.description,
  };
});

const marrigudaGallerySlides = [
  {
    id: 'sri-ramulavari-kalyanam',
    image: sriRamulavariKalyanamImage,
    imageAlt: 'Sri Ramulavari Kalyanam event in Marriguda',
    eyebrow: 'Village celebrations',
    title: 'Sri Ramulavari Kalyanam',
    description: 'A community celebration from Marriguda.',
  },
  {
    id: 'sarpanch-and-mro',
    image: sarpanchAndMroImage,
    imageAlt: 'Marriguda Sarpanch with the MRO',
    eyebrow: 'Village administration',
    title: 'Sarpanch and MRO',
    description: 'Village leadership and administration working together.',
  },
  {
    id: 'ramalayam-team',
    image: ramalayamTeamImage,
    imageAlt: 'Ramalayam team in Marriguda',
    eyebrow: 'Community service',
    title: 'Ramalayam Team',
    description: 'A team serving the Marriguda community.',
  },
  {
    id: 'zphs-school-and-sarpanch',
    image: zphsSchoolAndSarpanchImage,
    imageAlt: 'ZPHS School in Marriguda with the Sarpanch',
    eyebrow: 'Education and leadership',
    title: 'ZPHS School and Sarpanch',
    description: 'The village school and local leadership together.',
  },
  {
    id: 'mro-application-form',
    image: mroApplicationFormImage,
    imageAlt: 'MRO application form related to Marriguda',
    eyebrow: 'Public services',
    title: 'MRO Application Form',
    description: 'An application form for Marriguda public services.',
  },
  {
    id: 'marriguda-holi-celebration',
    image: holiCelebrationImage,
    imageAlt: 'Holi celebration in Marriguda',
    eyebrow: 'Festivals and culture',
    title: 'Holi Celebration',
    description: 'A colourful Holi celebration shared by the community.',
  },
  {
    id: 'temple-festival',
    image: templeFestivalImage,
    imageAlt: 'Temple festival celebration in Marriguda',
    eyebrow: 'Temples and traditions',
    title: 'Temple Festival',
    description: 'A temple festival celebration from Marriguda.',
  },
  {
    id: 'shivalayam-pooja-madhu-reddy',
    image: shivalayamPoojaMadhuReddyImage,
    imageAlt: 'Shivalayam pooja with Madhu Reddy in Marriguda',
    eyebrow: 'Temple worship',
    title: 'Shivalayam Pooja',
    description: 'A Shivalayam pooja attended by Madhu Reddy.',
  },
  {
    id: 'shivalayam-pooja',
    image: shivalayamPoojaImage,
    imageAlt: 'Shivalayam pooja in Marriguda',
    eyebrow: 'Temple worship',
    title: 'Shivalayam Pooja',
    description: 'A community pooja at the Shivalayam in Marriguda.',
  },
  {
    id: 'shivalayam-pooja-madhu-reddy-alt',
    image: shivalayamPoojaMadhuReddyAltImage,
    imageAlt: 'Shivalayam pooja with Madhu Reddy in Marriguda',
    eyebrow: 'Temple worship',
    title: 'Shivalayam Pooja with Madhu Reddy',
    description: 'A moment from the Shivalayam pooja in Marriguda.',
  },
  {
    id: 'sarpanch-team',
    image: sarpanchTeamImage,
    imageAlt: 'Marriguda Sarpanch team',
    eyebrow: 'Village administration',
    title: 'Sarpanch Team',
    description: 'The Sarpanch team serving Marriguda.',
  },
  {
    id: 'pulse-polio-drive',
    image: pulsePolioDriveImage,
    imageAlt: 'Pulse Polio drive in Marriguda',
    eyebrow: 'Community health',
    title: 'Pulse Polio Drive',
    description: 'A community health drive in Marriguda.',
  },
  {
    id: 'madhu-reddy-raghu-reddy',
    image: madhuReddyRaghuReddyImage,
    imageAlt: 'Madhu Reddy and Raghu Reddy in Marriguda',
    eyebrow: 'Community leaders',
    title: 'Madhu Reddy and Raghu Reddy',
    description: 'Community leaders from Marriguda.',
  },
  {
    id: 'grama-panchayat',
    image: gramaPanchayatImage,
    imageAlt: 'Grama Panchayat in Marriguda',
    eyebrow: 'Village administration',
    title: 'Grama Panchayat',
    description: 'The Grama Panchayat serving the Marriguda community.',
  },
  {
    id: 'gram-sabha',
    image: gramSabhaImage,
    imageAlt: 'Gram Sabha meeting in Marriguda',
    eyebrow: 'Public participation',
    title: 'Gram Sabha',
    description: 'A Gram Sabha meeting bringing the community together.',
  },
  {
    id: 'child-marriage-awareness',
    image: childMarriageAwarenessImage,
    imageAlt: 'Child marriage awareness programme in Marriguda',
    eyebrow: 'Community awareness',
    title: 'Child Marriage Awareness',
    description: 'A community awareness programme in Marriguda.',
  },
  {
    id: 'bonalu-celebrations',
    image: bonaluCelebrationsImage,
    imageAlt: 'Bonalu celebrations in Marriguda',
    eyebrow: 'Festivals and culture',
    title: 'Bonalu Celebrations',
    description: 'A Bonalu celebration shared by the Marriguda community.',
  },
  {
    id: 'ambedkar-celebrations',
    image: ambedkarCelebrationsImage,
    imageAlt: 'Ambedkar celebrations in Marriguda',
    eyebrow: 'Community celebrations',
    title: 'Ambedkar Celebrations',
    description: 'A community celebration honouring Dr. B. R. Ambedkar.',
  },
  {
    id: 'temple-construction',
    image: templeConstructionImage,
    imageAlt: 'Temple construction in Marriguda',
    eyebrow: 'Temple development',
    title: 'Temple Construction',
    description: 'A view of temple construction work in Marriguda.',
  },
  {
    id: 'sri-kantamaheshwara-temple-bhoomi-pooja',
    image: sriKantamaheshwaraTempleBhoomiPoojaImage,
    imageAlt: 'Sri Kantamaheshwara Temple Bhoomi Pooja in Marriguda',
    eyebrow: 'Temple traditions',
    title: 'Sri Kantamaheshwara Temple Bhoomi Pooja',
    description: 'The Bhoomi Pooja for the Sri Kantamaheshwara Temple.',
  },
  {
    id: 'sarampet-hill',
    image: sarampetHillImage,
    imageAlt: 'Sarampet Hill near Marriguda',
    eyebrow: 'Village landmarks',
    title: 'Sarampet Hill',
    description: 'A view of Sarampet Hill near Marriguda.',
  },
] as const;

export const galleryCarouselSlides = [...galleryPageShowcaseSlides, ...marrigudaGallerySlides];
