import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Attraction } from '../../types/content';

export function AttractionCard({ item }: { item: Attraction }) {
  const cardContent = (
    <>
      <div className="attraction-card__image-wrap">
        <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
        <span className="attraction-card__category">{item.category}</span>
      </div>
      <div className="attraction-card__body">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        {item.category !== 'Reservoir' && (
          <span className="circle-arrow" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        )}
      </div>
    </>
  );

  if (item.category === 'Reservoir') {
    return <article className="attraction-card group">{cardContent}</article>;
  }

  return (
    <Link className="attraction-card group" to="/grama-bharathi">
      {cardContent}
    </Link>
  );
}
