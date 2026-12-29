import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  HandHeart,
  Landmark,
  Map,
  MapPin,
  School,
  Sparkles,
  UserRound,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import { apiRequest } from '../services/http';
import {
  attractions as fallbackAttractions,
  villageEvents as fallbackEvents,
} from '../features/home/content';
import type { Attraction, VillageEvent } from '../types/content';
import { PageMeta } from '../components/PageMeta/PageMeta';
import { GalleryCarousel } from '../components/GalleryCarousel/GalleryCarousel';
import { Reveal } from '../components/Reveal/Reveal';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { AttractionCard } from '../components/Cards/AttractionCard';
import { EventCard } from '../components/Cards/EventCard';
import { galleryShowcaseSlides } from '../features/gallery/content';
import madhuReddyPhoto from '../assets/grama_bharathi/madhu-reddy.jpeg';
import groupPhoto from '../assets/village/group_photo.jfif';
import sarpanchTeamPhoto from '../assets/marriguda/sarpanch-team.webp';
import mroApplicationFormPhoto from '../assets/marriguda/marriguda_mro_application_form.webp';
import sarpanchAndMroPhoto from '../assets/marriguda/sarpanch_and-mro.webp';
import templeConstructionPhoto from '../assets/marriguda/temple-construction.webp';
import sriKantamaheshwaraTempleBhoomiPoojaPhoto from '../assets/marriguda/sri-kantamaheshwara-temple-bhoomi-pooja.webp';
import shivalayamPoojaMadhuReddyPhoto from '../assets/marriguda/Shivalayam_Pooja-Madhu-Reddy.webp';
import marrigudaLandscapePhoto from '../assets/images.webp';
import shireeshaLokeshPhoto from '../assets/village/Shireesha_Lokesh.png';
import komatiReddyPhoto from '../assets/village/komati_reddy_rajagopal_reddy.jpg';
import chamalaKiranPhoto from '../assets/village/chamala_kiran_kumar_reddy.jpg';
import nellikantiSatyamPhoto from '../assets/village/nellikanti_satyam.jpg';
import ward1Photo from '../assets/village/ward_1.jpg';
import ward2Photo from '../assets/village/ward_2.jpg';
import ward3Photo from '../assets/village/ward_3.jpg';
import ward4Photo from '../assets/village/ward_4.jpg';
import ward5Photo from '../assets/village/ward_5.jpg';
import ward6Photo from '../assets/village/ward_6.jpg';
import ward7Photo from '../assets/village/ward_7.jpg';
import ward8Photo from '../assets/village/ward_8.jpg';
import ward10Photo from '../assets/village/ward_10.jpg';
import ward11Photo from '../assets/village/ward_11.jpg';
import ward12Photo from '../assets/village/ward_12.jpg';
import rrrTeaser from './RrrUpdateTeaser.module.scss';
import styles from './HomePage.module.scss';

type Collection<T> = { data: T[] };

type Contribution = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const homeCarouselSlides = [
  {
    id: 'marriguda-landscape',
    image: marrigudaLandscapePhoto,
    imageAlt: 'Marriguda landscape with hills and green fields',
    eyebrow: 'Discover Marriguda',
    title: 'A landscape to remember',
    description: 'Open hills, green fields and the quiet beauty of Marriguda.',
  },
  ...galleryShowcaseSlides,
];

const contributions: Contribution[] = [
  {
    title: 'Grama Bharathi',
    description:
      'Donations supporting village development, education, community welfare and social activities.',
    icon: BookOpenCheck,
  },
  {
    title: 'Shivalayam',
    description:
      'Support for temple renovation, maintenance, spiritual activities and community gatherings.',
    icon: Landmark,
  },
  {
    title: 'Government High School',
    description:
      'Contributions toward school infrastructure, classrooms, learning resources and student welfare.',
    icon: School,
  },
  {
    title: 'Hare Rama Hare Krishna Activities',
    description:
      'Support for spiritual programs, religious events, community service and cultural activities.',
    icon: Sparkles,
  },
  {
    title: 'Support for Families & Village Homes',
    description:
      'Assistance with housing, home improvements and welfare support for families in need.',
    icon: HandHeart,
  },
];

const contributionImpact = [
  'Community Development',
  'Education Support',
  'Temple Development',
  'Social Welfare',
  'NRI Contributions',
];

const mapUrl =
  'https://www.google.com/maps/@16.9413985,78.8576199,1586m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

type Representative = {
  name: string;
  role: string;
  detail: string;
  image?: string;
  imagePosition?: string;
};

const representatives: Representative[] = [
  {
    name: "Hon'ble Sri. Komati Reddy Rajagopal Reddy",
    role: 'Member of Legislative Assembly',
    detail: 'Munugode Assembly Constituency',
    image: komatiReddyPhoto,
    imagePosition: '50% 18%',
  },
  {
    name: "Hon'ble Sri. Chamala Kiran Kumar Reddy",
    role: 'Member of Parliament',
    detail: 'Lok Sabha — Bhongir Parliamentary Constituency',
    image: chamalaKiranPhoto,
    imagePosition: '50% 18%',
  },
  {
    name: "Hon'ble Sri. Nellikanti Satyam",
    role: 'Member of Legislative Council',
    detail: 'Mla Quota',
    image: nellikantiSatyamPhoto,
    imagePosition: '50% 18%',
  },
  {
    name: 'Smt. Veeramalla Shireesha Lokesh',
    role: 'Sarpanch',
    detail: 'Chairperson of the Gram Panchayat',
    image: shireeshaLokeshPhoto,
    imagePosition: '50% 20%',
  },
  {
    name: 'Sri. Maheshwaram Ramesh',
    role: 'Deputy Sarpanch',
    detail: 'Ward 5 Member',
    image: ward5Photo,
    imagePosition: '50% 20%',
  },
];

const wardMembers = [
  {
    ward: 'Ward 1',
    name: 'Sri. Moammed Jameer',
    image: ward1Photo,
  },
  {
    ward: 'Ward 2',
    name: 'Smt. Maheshwaram Yadamma',
    image: ward2Photo,
  },
  {
    ward: 'Ward 3',
    name: 'Smt. Gyara Venkatamma',
    image: ward3Photo,
  },
  {
    ward: 'Ward 4',
    name: 'Sri. Jarpula Hanmanthu',
    image: ward4Photo,
  },
  {
    ward: 'Ward 6',
    name: 'Sri. Nalla Chendra Shekar',
    image: ward6Photo,
  },
  {
    ward: 'Ward 7',
    name: 'Smt. Siliveru Kalpana',
    image: ward7Photo,
  },
  {
    ward: 'Ward 8',
    name: 'Sri. Siliveru Raghu',
    image: ward8Photo,
  },
  {
    ward: 'Ward 10',
    name: 'Sri. Kondapuram Naresh',
    image: ward10Photo,
  },
  {
    ward: 'Ward 11',
    name: 'Smt. Theermani Anjamma',
    image: ward11Photo,
  },
  {
    ward: 'Ward 12',
    name: 'Sri. Muddam Sriramulu',
    image: ward12Photo,
  },
];

export function HomePage() {
  const attractionQuery = useQuery({
    queryKey: ['public', 'attractions'],
    queryFn: () => apiRequest<Collection<Attraction>>('/public/attractions'),
    select: (result) => result.data,
  });
  const eventQuery = useQuery({
    queryKey: ['public', 'events'],
    queryFn: () => apiRequest<Collection<VillageEvent>>('/public/events'),
    select: (result) => result.data,
  });
  const attractions = attractionQuery.data?.length
    ? attractionQuery.data.slice(0, 3)
    : fallbackAttractions;
  const events = eventQuery.data?.length ? eventQuery.data.slice(0, 2) : fallbackEvents;
  const gatherAroundEvents = events.map((event, index) => ({
    ...event,
    title: index === 1 ? 'MRO meeting' : event.title,
    description:
      index === 0 ? 'MRO also participated in this gathering.' : 'MRO also joined the meeting.',
    image: index === 0 ? mroApplicationFormPhoto : sarpanchAndMroPhoto,
    imageAlt:
      index === 0 ? 'MRO application form for Marriguda' : 'Marriguda Sarpanch with the MRO',
  }));

  return (
    <>
      <PageMeta
        title="మర్రిగూడ"
        description="Discover the landscapes, heritage and welcoming community of Marriguda."
      />

      <GalleryCarousel slides={homeCarouselSlides} label="Marriguda village gallery highlights" />

      <div className={styles.quickLinksWrap}>
        <nav className={styles.quickLinks} aria-label="Quick links">
          <a className={styles.quickLink} href="/about#mandal-villages">
            <span className={styles.quickIcon}>
              <Landmark size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Village directory</strong>
              <span>Find a village panchayat</span>
            </span>
            <ArrowRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
          <a className={styles.quickLink} href={mapUrl} target="_blank" rel="noreferrer">
            <span className={styles.quickIcon}>
              <Map size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Find on the map</strong>
              <span>Get your bearings</span>
            </span>
            <ArrowUpRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
          <a className={styles.quickLink} href="/about#village-profile-title">
            <span className={styles.quickIcon}>
              <BookOpen size={22} aria-hidden="true" />
            </span>
            <span className={styles.quickCopy}>
              <strong>Local resources</strong>
              <span>Useful official links</span>
            </span>
            <ArrowRight className={styles.quickArrow} size={19} aria-hidden="true" />
          </a>
        </nav>
      </div>

      <section className="intro-section" id="discover">
        <div className="container intro-section__grid">
          <Reveal delay={0.1}>
            <div className="intro-section__copy">
              <h2>
                About
                <em>
                  <span lang="te">మర్రిగూడ</span>
                </em>
              </h2>
              <p>
                Marriguda is a prominent village, Gram Panchayat, and Mandal headquarters in
                Nalgonda District, Telangana, located approximately 60 km from Hyderabad. Known for
                its rich cultural heritage, agricultural traditions, and strong community values,
                Marriguda serves as an important administrative, educational, and social center for
                surrounding villages.
              </p>
              <p>
                The Marriguda Gram Panchayat has a population of 3,952 residents, 2 habitations, 12
                wards, and a geographical area of 1,607 acres. Committed to transparent governance
                and sustainable development, the Gram Panchayat assesses village needs, prepares
                annual development plans through the Gram Sabha, and publicly reports progress under
                the Gram Panchayat Spatial Application Plan (GP-SAP) across various government
                departments.
              </p>
              <p>
                Agriculture remains a primary occupation, with major crops including rice, cotton,
                jowar, and chilli. The village supports education through government and private
                schools, colleges, and hostels serving students from nearby communities. Essential
                public institutions, healthcare facilities, banks, temples, and community
                organizations contribute to village life.
              </p>
              <p>
                Marriguda proudly celebrates traditional festivals such as Bathukamma, Dasara,
                Bonalu, Sankranti, Ganesh Chaturthi, and Diwali, reflecting its vibrant Telangana
                culture and community unity.
              </p>
              <p>
                Despite challenges such as water scarcity and fluoride-affected groundwater,
                Marriguda continues to focus on infrastructure improvements, education, agricultural
                development, public welfare, and community participation. With the collective
                efforts of the Gram Panchayat, local residents, and people from Marriguda living
                across India and abroad, the village strives toward a sustainable, inclusive, and
                prosperous future.
              </p>
              <Link className="text-link" to="/about">
                Meet Marriguda <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
          <Reveal className="intro-section__image" delay={0.15}>
            <img
              src={groupPhoto}
              alt="Marriguda village group photograph"
              loading="lazy"
              decoding="async"
            />
            <span className="image-note">Marriguda community</span>
          </Reveal>
        </div>
      </section>

      <section className={`representatives ${styles.representativesSection}`}>
        <div className="container">
          <Reveal>
            <div className={styles.sectionHeading}>
              <h2 className={styles.sectionHeadingTitle}>Public Representatives</h2>
              <p>
                Elected representatives and officials of the Gram Panchayat. Only public office
                holders are listed.
              </p>
            </div>
          </Reveal>

          <div className={styles.representativesGrid}>
            {representatives.map((representative, index) => (
              <Reveal key={representative.name} delay={index * 0.07} variant="zoom-in">
                <article className={styles.representativeCard}>
                  <div className={styles.representativeAvatar}>
                    {representative.image ? (
                      <img
                        src={representative.image}
                        alt={representative.name}
                        loading="lazy"
                        decoding="async"
                        width="58"
                        height="58"
                        style={{ objectPosition: representative.imagePosition }}
                      />
                    ) : (
                      <UserRound size={24} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className={styles.representativeName}>{representative.name}</h3>
                  <p className={styles.representativeRole}>{representative.role}</p>
                  <p className={styles.representativeDetail}>{representative.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className={styles.wardMembersSection}>
            <div className={styles.wardMembersHeading}>
              <h3>11 Ward Members</h3>
              <p>Elected members representing all 11 wards.</p>
            </div>
            <ul className={styles.wardGrid}>
              {wardMembers.map((member) => (
                <li key={member.ward} className={styles.wardCard}>
                  <img
                    className={styles.wardPhoto}
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    width="58"
                    height="58"
                  />
                  <span>
                    <span className={styles.wardLabel}>{member.ward}</span>
                    <span className={styles.wardName}>{member.name}</span>
                    <span className={styles.wardDesignation}>Ward Member</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className={styles.groupPhotoWrap} delay={0.12}>
            <figure className={styles.groupPhotoFrame}>
              <img
                src={sarpanchTeamPhoto}
                alt="Group photograph of Marriguda Gram Panchayat"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className={rrrTeaser.section} aria-label="Regional Ring Road update">
        <div className="container">
          <Reveal>
            <Link className={rrrTeaser.card} to="/events#rrr-nalgonda">
              <span className={rrrTeaser.icon}>
                <MapPin size={21} />
              </span>
              <span className={rrrTeaser.copy}>
                <span className={rrrTeaser.eyebrow}>Marriguda infrastructure update</span>
                <strong>
                  Nalgonda district notice names Marriguda in the Southern RRR alignment
                </strong>
                <span>
                  Read what the official listing confirms and how to verify parcel details.
                </span>
              </span>
              <ArrowUpRight className={rrrTeaser.arrow} size={22} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad attractions-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Make your own way"
              title="A few places to begin"
              description="From open landscapes to familiar village paths, let curiosity lead the way."
            />
          </Reveal>
          <div className="attraction-grid">
            {attractions.map((item, index) => (
              <Reveal
                key={item.slug}
                delay={index * 0.08}
                variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              >
                <AttractionCard item={item} />
              </Reveal>
            ))}
          </div>
          <div className="section-link-row">
            <Link className="text-link" to="/attractions">
              See all the village <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="service-strip section-pad">
        <div className={`container ${styles.contributionSection}`}>
          <Reveal>
            <SectionHeading
              eyebrow="Many hands, one hometown"
              title="Proud Contributors of Marriguda"
              description="Recognizing the generous individuals and organizations that helped shape our village development."
            />
          </Reveal>
          <Reveal variant="fade-up">
            <article className={styles.contributorFeature}>
              <div className={styles.contributorPortrait}>
                <img
                  src={madhuReddyPhoto}
                  alt="Madhu Reddy Gummakonda"
                  loading="lazy"
                  decoding="async"
                />
                <p>Madhu Reddy Gummakonda</p>
              </div>
              <div className={styles.contributorContent}>
                <p className="eyebrow">One contributor, many ways to serve</p>
                <h3 id="madhu-reddy-contributions">Madhu Reddy Gummakonda</h3>
                <p className={styles.contributorIntro}>
                  These contributions were donated by Madhu Reddy in support of Marriguda and its
                  people.
                </p>
                <ul className={styles.contributionList}>
                  {contributions.map(({ icon: Icon, title, description }) => (
                    <li key={title}>
                      <Link
                        className={styles.contributionListLink}
                        to="/nri-contributions#nri-contributor-madhu-reddy-gummakonda"
                      >
                        <span className={styles.contributionListIcon} aria-hidden="true">
                          <Icon size={19} />
                        </span>
                        <span>
                          <strong>{title}</strong>
                          <small>{description}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.contributionImpact}>
                <div className={styles.impactHeading}>
                  <p className="eyebrow">A growing legacy</p>
                  <h3>Impact across Marriguda</h3>
                  <p>Figures will be added after they are confirmed with the community.</p>
                </div>
                <div className={styles.impactGrid}>
                  {contributionImpact.map((label) => (
                    <div className={styles.impactItem} key={label}>
                      <strong aria-label={`${label}: figures to be confirmed`}>—</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="events-section section-pad">
        <div className="container">
          <Reveal>
            <div className="section-title-row">
              <SectionHeading
                eyebrow="Life together"
                title="Gather around"
                description="A little food, a few stories, and good company."
              />
              <Link className="text-link" to="/events">
                All events <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
          <div className="event-grid">
            {gatherAroundEvents.map((event, index) => (
              <Reveal
                key={event.slug}
                delay={index * 0.1}
                variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              >
                <EventCard item={event} />
              </Reveal>
            ))}
          </div>
          <p className="content-note">
            Event names and dates are sample content. Please confirm local listings before
            travelling.
          </p>
        </div>
      </section>

      <section className="gallery-preview section-pad">
        <div className="container">
          <Reveal>
            <div className="section-title-row">
              <SectionHeading eyebrow="Through our eyes" title="Little things worth remembering" />
              <Link className="text-link" to="/gallery">
                Visit the gallery <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
          <div className="gallery-grid">
            <Reveal className="gallery-grid__large" variant="zoom-in">
              <img
                src={templeConstructionPhoto}
                alt="Temple construction in Marriguda"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal delay={0.08} variant="slide-right">
              <img
                src={sriKantamaheshwaraTempleBhoomiPoojaPhoto}
                alt="Sri Kantamaheshwara Temple Bhoomi Pooja in Marriguda"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal delay={0.16} variant="slide-left">
              <img
                src={shivalayamPoojaMadhuReddyPhoto}
                alt="Shivalayam Pooja with Madhu Reddy in Marriguda"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="guest-note-section section-pad">
        <Reveal variant="zoom-in">
          <div className="container guest-note">
            <div className="guest-note__icon">
              <UsersRound size={25} />
            </div>
            <p className="eyebrow">A note for the journey</p>
            <blockquote>
              “The best memories are often the simplest — time outdoors, a welcoming hello, and
              nowhere else you need to be.”
            </blockquote>
            <p className="guest-note__byline">Sample visitor story</p>
          </div>
        </Reveal>
      </section>

      <section className="map-section section-pad">
        <div className="container map-section__grid">
          <Reveal>
            <div>
              <p className="eyebrow">Find your way here</p>
              <h2>
                Take the scenic <em>route.</em>
              </h2>
              <p>
                Come with a little time to spare. The best parts of a village visit rarely need a
                timetable.
              </p>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Marriguda, Telangana, India')}`}
                target="_blank"
                rel="noreferrer"
              >
                Open directions <ArrowUpRight size={17} />
              </a>
              <p className="content-note">
                Search result is approximate. Confirm the destination and route before travelling.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="map-frame">
              <a
                className="map-frame__link"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Marriguda map in Google Maps (opens in a new tab)"
              >
                <span className="map-frame__marker" aria-hidden="true">
                  <MapPin size={42} />
                </span>
                <strong className="map-frame__title">Explore Marriguda</strong>
                <span className="map-frame__action">
                  Open the interactive map <ArrowUpRight size={17} aria-hidden="true" />
                </span>
                <span className="map-frame__label">
                  <MapPin size={15} aria-hidden="true" />
                  Marriguda, Telangana
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
