import { ArrowUpRight, CalendarDays, Landmark, MapPin, Navigation, Phone } from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

type School = {
  name: string;
  shortName: string;
  previousName?: string;
  established: string;
  udise: string;
  type: string;
  management: string;
  classes: string;
  medium?: string;
  board?: string;
  location: string;
  mandal?: string;
  district: string;
  pin: string;
  facilities: string[];
};

const schools: School[] = [
  {
    name: 'Zilla Parishad High School, Marriguda',
    shortName: 'ZPHS Marriguda',
    established: '1961',
    udise: '36291201405',
    type: 'Government, co-educational',
    management: 'Local Body / Zilla Parishad',
    classes: '6th to 10th',
    location: 'Marriguda Village',
    mandal: 'Marriguda',
    district: 'Nalgonda',
    pin: '508245',
    facilities: [
      'Government school building',
      'Drinking water',
      'Library',
      'Internet',
      'Digital board',
      '9 desktop computers',
      'Separate boys’ and girls’ toilets',
    ],
  },
  {
    name: 'Mandal Parishad Primary School, Marriguda',
    shortName: 'MPPS Marriguda',
    established: '1960',
    udise: '36291201401',
    type: 'Government primary school',
    management: 'Local Body',
    classes: '1st to 5th',
    medium: 'Telugu',
    location: 'Marriguda Village',
    district: 'Nalgonda',
    pin: '508245',
    facilities: [
      'Government building',
      'Library',
      'Drinking water',
      'Separate toilets',
      'Midday meal facility',
      'Electricity',
    ],
  },
  {
    name: 'Telangana Model School, Marriguda',
    shortName: 'PM SHRI TGMS Marriguda',
    previousName: 'TSMS Marriguda',
    established: '2013',
    udise: '36291201417',
    type: 'Government, co-educational',
    management: 'Department of Education',
    classes: '6th to 12th',
    medium: 'English',
    board: 'Telangana State Board',
    location: 'Marriguda Village',
    district: 'Nalgonda',
    pin: '508245',
    facilities: [
      'Government school building',
      'Library',
      'Drinking water',
      'Internet',
      'Digital board',
      '6 desktop computers',
      'Separate toilets',
      'Playground, according to the PM SHRI directory',
    ],
  },
  {
    name: 'Kasturba Gandhi Balika Vidyalaya, Marriguda',
    shortName: 'KGBV Marriguda',
    established: '2008',
    udise: '36291201411',
    type: 'Government girls’ school',
    management: 'Department of Education / KGBV',
    classes: '6th to 10th in the detailed directory',
    location: 'Marriguda Village',
    district: 'Nalgonda',
    pin: '508245',
    facilities: [
      'Government building',
      'Drinking water',
      'Library',
      'Internet',
      'Girls’ toilet facilities',
      'Desktop computer',
      'Printer',
    ],
  },
  {
    name: 'St. Mary Upper Primary School, Marriguda',
    shortName: 'St. Mary UPS',
    established: '2011',
    udise: '36291201414',
    type: 'Private, co-educational',
    management: 'Private Unaided (Recognized)',
    classes: '1st to 7th',
    location: 'Marriguda Village',
    mandal: 'Marriguda',
    district: 'Nalgonda',
    pin: '508245',
    facilities: [
      'Private school building',
      'Library',
      'Drinking water',
      'Handwashing facilities',
      'Separate boys’ and girls’ toilets',
    ],
  },
];

type College = {
  name: string;
  location: string;
  code: string;
  management: string;
  type: string;
  university: string;
  seats: string;
  tuitionFee: string;
  phones: string[];
  established?: string;
  directionsUrl: string;
  sourceUrl: string;
};

const colleges: College[] = [
  {
    name: 'M.J.R. College of Education',
    location: 'Marriguda Village & Mandal, Nalgonda District, Telangana 508245',
    code: 'MJRN',
    management: 'Private Unaided',
    type: 'Co-educational',
    university: 'Mahatma Gandhi University',
    seats: '100',
    tuitionFee: '₹27,000',
    phones: ['9440929903'],
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=MJR+BEd+College+Marriguda+508245',
    sourceUrl:
      'https://edcetadm.tgche.ac.in/pdf/MAHATMA%20GANDHI%20UNIVERSITY.pdf?raj=452299226321',
  },
  {
    name: 'Enrich Christian College of Education',
    location: 'Marriguda, Nalgonda District, Telangana 508245',
    code: 'ENRC',
    management: 'Private Unaided',
    type: 'Co-educational',
    university: 'Mahatma Gandhi University',
    seats: '100',
    tuitionFee: '₹30,000',
    phones: ['7893398384', '08692-226722'],
    established: '2003, according to a third-party directory',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Enrich+Christian+College+of+Education+Marriguda',
    sourceUrl:
      'https://northhilleducation.com/university/telangana/nalgonda-telangana/48921-enrich-christian-college-of-education-ecce',
  },
];

export function SchoolsSection() {
  return (
    <section className="school-section section-pad" aria-label="Education & Schools in Marriguda">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Education in Marriguda"
            title="Education & Schools in Marriguda"
            description="Government and private school profiles, facilities and historical directory records for Marriguda."
          />
        </Reveal>

        <p className="school-section__notice">
          Facility figures are historical directory records. Confirm current details with each
          school or the Government of India Know Your School portal before relying on them for
          admission or official purposes.
        </p>

        <div className="school-card-grid">
          {schools.map((school, index) => (
            <Reveal key={school.udise} delay={index * 0.08} variant="zoom-in">
              <article className="content-card school-card">
                <div className="school-card__header">
                  <span className="school-card__icon" aria-hidden="true">
                    <Landmark size={25} />
                  </span>
                  <div>
                    <p className="school-card__short-name">{school.shortName}</p>
                    <h3>{school.name}</h3>
                  </div>
                </div>

                <dl className="school-card__facts">
                  <div>
                    <dt>Established</dt>
                    <dd>
                      <CalendarDays size={15} aria-hidden="true" />
                      {school.established}
                    </dd>
                  </div>
                  <div>
                    <dt>UDISE code</dt>
                    <dd>{school.udise}</dd>
                  </div>
                  <div>
                    <dt>School type</dt>
                    <dd>{school.type}</dd>
                  </div>
                  <div>
                    <dt>Management</dt>
                    <dd>{school.management}</dd>
                  </div>
                  <div>
                    <dt>Classes</dt>
                    <dd>{school.classes}</dd>
                  </div>
                  {school.medium && (
                    <div>
                      <dt>Medium</dt>
                      <dd>{school.medium}</dd>
                    </div>
                  )}
                  {school.board && (
                    <div>
                      <dt>Board</dt>
                      <dd>{school.board}</dd>
                    </div>
                  )}
                  {school.previousName && (
                    <div>
                      <dt>Previous listing</dt>
                      <dd>{school.previousName}</dd>
                    </div>
                  )}
                </dl>

                <div className="school-card__location">
                  <MapPin size={17} aria-hidden="true" />
                  <span>
                    {school.location}
                    {school.mandal && ` · ${school.mandal} Mandal`}
                    {' · '}
                    {school.district} District, Telangana · PIN {school.pin}
                    {' · India'}
                  </span>
                </div>

                <div className="school-card__facilities">
                  <h4>Facilities</h4>
                  <ul>
                    {school.facilities.map((facility) => (
                      <li key={facility}>{facility}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="college-section">
          <div className="college-section__heading">
            <p className="eyebrow">Higher education</p>
            <h3>B.Ed Colleges in Marriguda</h3>
            <p>Two B.Ed colleges are listed in Marriguda for the 2026–2027 academic year.</p>
          </div>

          <div className="college-card-grid">
            {colleges.map((college, index) => (
              <Reveal key={college.code} delay={index * 0.08} variant="zoom-in">
                <article className="content-card college-card">
                  <div className="college-card__header">
                    <span className="college-card__icon" aria-hidden="true">
                      <Landmark size={25} />
                    </span>
                    <div>
                      <p className="college-card__code">{college.code}</p>
                      <h4>{college.name}</h4>
                    </div>
                  </div>

                  <dl className="college-card__facts">
                    <div>
                      <dt>Course</dt>
                      <dd>Bachelor of Education (B.Ed)</dd>
                    </div>
                    <div>
                      <dt>College code</dt>
                      <dd>{college.code}</dd>
                    </div>
                    <div>
                      <dt>Management</dt>
                      <dd>{college.management}</dd>
                    </div>
                    <div>
                      <dt>College type</dt>
                      <dd>{college.type}</dd>
                    </div>
                    <div>
                      <dt>University</dt>
                      <dd>{college.university}</dd>
                    </div>
                    <div>
                      <dt>Approved seats</dt>
                      <dd>{college.seats}</dd>
                    </div>
                    <div>
                      <dt>Listed tuition fee</dt>
                      <dd>{college.tuitionFee}</dd>
                    </div>
                    {college.established && (
                      <div>
                        <dt>Established</dt>
                        <dd>{college.established}</dd>
                      </div>
                    )}
                  </dl>

                  <p className="college-card__location">
                    <MapPin size={17} aria-hidden="true" />
                    <span>{college.location}</span>
                  </p>

                  <div className="college-card__contacts">
                    {college.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replaceAll('-', '')}`}
                        aria-label={`Call ${college.name} at ${phone}`}
                      >
                        <Phone size={16} aria-hidden="true" />
                        {phone}
                      </a>
                    ))}
                  </div>

                  <div className="college-card__actions">
                    <a
                      href={college.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Get directions to ${college.name}`}
                    >
                      <Navigation size={16} aria-hidden="true" />
                      Get Directions
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={college.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View source for ${college.name}`}
                    >
                      View Source
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="college-admissions">
            <h4>Admissions Information</h4>
            <p>
              Both colleges appear in the Telangana B.Ed admissions list for 2026–2027. Admissions
              are handled through the TG EdCET counselling process.
            </p>
            <a
              href="https://edcetadm.tgche.ac.in/pdf/MAHATMA%20GANDHI%20UNIVERSITY.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View the official Telangana B.Ed college list
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
