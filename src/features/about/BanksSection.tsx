import { ArrowUpRight, Landmark, MapPin, Navigation } from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

type Bank = {
  name: string;
  location: string;
  ifsc?: string;
  updatedIfsc?: string;
  services: string;
  phone?: string;
  directionsUrl: string;
};

const banks: Bank[] = [
  {
    name: 'Central Bank of India, Marriguda Branch',
    location: 'Marriguda, Nalgonda District, Telangana',
    ifsc: 'CBIN0281261',
    services: 'Banking services and offsite ATM',
    phone: '086922 76621',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Central+Bank+of+India+Marriguda+Branch+Marriguda+Nalgonda+Telangana',
  },
  {
    name: 'Union Bank of India, Sivannaguda Branch',
    location: 'Shivannaguda, Marriguda Mandal, Telangana, 508245',
    ifsc: 'UBIN0543951',
    services: 'Retail banking, agricultural banking, and on-site ATM',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Union+Bank+of+India+Sivannaguda+Branch+Shivannaguda+Marriguda+Mandal+Telangana+508245',
  },
  {
    name: 'Telangana Grameena Bank (APGVB), Marriguda',
    location: 'WVR5+3VV, Marriguda, Nalgonda District, Telangana 508245',
    ifsc: 'APGV0006285',
    updatedIfsc: 'TGRB0006285',
    services: 'Rural banking and agricultural financial services',
    directionsUrl:
      'https://www.google.com/maps/place/Apgvb+MARRIGUDA/@16.9402288,78.8571097,721m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bcae35d1b803e7d:0x3e29ff228476f876!8m2!3d16.9402288!4d78.8596846!16s%2Fg%2F11ghb2b2zh?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
  },
];

export function BanksSection() {
  return (
    <section className="bank-section section-pad" aria-label="Banks & ATMs in Marriguda">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Local banking"
            title="Banks & ATMs in Marriguda"
            description="Banking and ATM options for residents and visitors in Marriguda and nearby Shivannaguda."
          />
        </Reveal>

        <p className="bank-section__notice">
          The details below are supplied for convenience. Confirm IFSC codes, phone numbers, branch
          hours and ATM availability directly with the bank before visiting.
        </p>

        <div className="bank-card-grid">
          {banks.map((bank, index) => (
            <Reveal key={bank.name} delay={index * 0.08} variant="zoom-in">
              <article className="content-card bank-card">
                <div className="bank-card__header">
                  <span className="bank-card__icon" aria-hidden="true">
                    <Landmark size={25} />
                  </span>
                  <h3>{bank.name}</h3>
                </div>

                <div className="bank-card__details">
                  <p className="bank-card__detail">
                    <MapPin size={17} aria-hidden="true" />
                    <span>
                      <strong>Location</strong>
                      {bank.location}
                    </span>
                  </p>

                  {bank.ifsc && (
                    <p className="bank-card__detail">
                      <span className="bank-card__label">IFSC (provided)</span>
                      <span className="bank-card__ifsc">{bank.ifsc}</span>
                    </p>
                  )}

                  {bank.phone && (
                    <p className="bank-card__detail">
                      <span className="bank-card__label">Contact</span>
                      <span>{bank.phone}</span>
                    </p>
                  )}

                  {bank.updatedIfsc && (
                    <p className="bank-card__detail">
                      <span className="bank-card__label">Updated IFSC (provided)</span>
                      <span className="bank-card__ifsc">{bank.updatedIfsc}</span>
                    </p>
                  )}

                  <p className="bank-card__detail">
                    <span className="bank-card__label">Reported services</span>
                    <span>{bank.services}</span>
                  </p>
                </div>

                <div className="bank-card__actions">
                  <a
                    className="bank-card__directions"
                    href={bank.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Get directions to ${bank.name}`}
                  >
                    <Navigation size={16} aria-hidden="true" />
                    Get Directions
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
