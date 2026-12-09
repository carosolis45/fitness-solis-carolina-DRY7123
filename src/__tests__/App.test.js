import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

test('renderiza el título de Fitness Tracker', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText(/Fitness Tracker/i)).toBeInTheDocument();
  });
});