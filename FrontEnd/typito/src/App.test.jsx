import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the photo upload interface', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: async () => ({ result: [] }) }));
  try {
    render(<App />);
    expect(screen.getByText('SkyLinsta')).toBeInTheDocument();
    expect(screen.getByText('UpLoad Pic:')).toBeInTheDocument();
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
  } finally {
    vi.unstubAllGlobals();
  }
});
