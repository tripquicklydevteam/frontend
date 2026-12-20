import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import apiClient from '@/services/api/apiClient';
import PackageListingPage from '../pages/PackageListingPage';

vi.mock('@/services/api/apiClient', () => ({ default: { post: vi.fn() } }));

const item = {
  id: 6,
  title: 'Rajasthan Tour',
  slug: 'rajasthan-tour',
  duration_days: 8,
  duration_nights: 7,
  pricing: { price: 20000, regularPrice: 29500, currency: 'INR', per: 'person' },
};

const reply = (data, pageCount = 1) => ({
  data: { data, meta: { pagination: { pageCount } } },
});

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <PackageListingPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('PackageListingPage', () => {
  beforeEach(() => {
    apiClient.post.mockReset();
  });

  it('posts to the group packages endpoint and renders the results', async () => {
    apiClient.post.mockResolvedValue(reply([item]));
    renderPage();

    expect(await screen.findByRole('heading', { name: 'Rajasthan Tour' })).toBeVisible();
    expect(screen.getByText('₹20,000')).toBeVisible();
    expect(screen.getByText('₹29,500')).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'Details of Rajasthan Tour' }),
    ).toHaveAttribute('href', '/packages/rajasthan-tour');
    expect(apiClient.post).toHaveBeenCalledWith('/v1/group-packages/list', {
      page: 1,
      pageSize: 12,
    });
  });

  it('requests the next page', async () => {
    apiClient.post.mockResolvedValue(reply([item], 2));
    renderPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Page 2 of 2')).toBeVisible();
    expect(apiClient.post).toHaveBeenLastCalledWith('/v1/group-packages/list', {
      page: 2,
      pageSize: 12,
    });
  });

  it('shows an error when the request fails', async () => {
    apiClient.post.mockRejectedValue(new Error('Network Error'));
    renderPage();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network Error');
  });
});
