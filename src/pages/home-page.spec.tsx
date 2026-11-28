import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { Component as HomePage } from './home-page';

vi.mock('@/features/instagram-reels/reels-api', () => ({
  useInstagramReelsQuery: () => ({
    data: { items: [], total: 0, totalPages: 0 },
    isError: false,
  }),
}));

vi.mock('@/features/repair/repair-showcase-api', () => ({
  useRepairShowcaseQuery: () => ({
    data: {
      items: [
        { id: '1', slug: 'screen', title: 'Screen care', summary: 'Display repairs', sortOrder: 1 },
      ],
    },
    isLoading: false,
    isError: false,
  }),
}));

vi.mock('@/features/website/website-activity', () => ({
  GoogleReviewInvitation: () => null,
}));

describe('storefront home page', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('renders the repair entry point and service navigation', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /a fresh start/i })).toBeVisible();
    expect(screen.getByRole('link', { name: /explore repairs/i })).toHaveAttribute(
      'href',
      '/services',
    );
    expect(screen.getByRole('link', { name: /screen care/i })).toHaveAttribute(
      'href',
      '/services#screen',
    );
  });
});
