import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home';

test('debe cargar los entrenamientos desde MSW', async () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Cardio Intenso')).toBeInTheDocument();
  });

  expect(screen.getByText('Fuerza Total')).toBeInTheDocument();
});