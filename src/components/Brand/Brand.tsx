import { Sprout } from 'lucide-react';
import { Link } from 'react-router';

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Marriguda home">
      <span className="brand__mark" aria-hidden="true">
        <Sprout size={25} strokeWidth={1.7} />
      </span>
      <span className="brand__name">
        Marriguda{' '}
        <span>
          <span className="brand__telugu" lang="te">
            మర్రిగూడ
          </span>{' '}
          {' '}Nalgonda, Telangana
        </span>
      </span>
    </Link>
  );
}
