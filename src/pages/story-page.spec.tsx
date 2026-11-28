import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { Component as StoryPage } from './story-page';

describe('StoryPage', () => {
  it('shows the workshop story and keeps repair navigation accessible', () => {
    render(
      <MemoryRouter>
        <StoryPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /Behind the repair/i })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('link', { name: /explore repairs/i })).toHaveAttribute(
      'href',
      '/services',
    );
  });
});
