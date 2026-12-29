// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AttractionCard } from './AttractionCard';

describe('AttractionCard', () => {
  it('links to the Tourism page', () => {
    render(
      <MemoryRouter>
        <AttractionCard
          item={{
            slug: 'village-path',
            name: 'Village Path',
            category: 'Landmark',
            description: 'A familiar village path.',
            image: '/village-path.jpg',
            imageAlt: 'Village path',
          }}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /Village Path/ })).toHaveAttribute(
      'href',
      '/tourism',
    );
  }, 10_000);
});
