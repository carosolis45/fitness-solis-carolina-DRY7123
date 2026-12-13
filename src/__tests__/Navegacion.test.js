import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

test('el usuario abre un detalle y vuelve al listado', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const botones = await screen.findAllByRole('link', { name: /ver detalles/i });
  userEvent.click(botones[1]);
  expect(await screen.findByText('Sentadillas')).toBeInTheDocument();
  expect(screen.getByText('250 kcal')).toBeInTheDocument();

  userEvent.click(screen.getByRole('link', { name: /volver a entrenamientos/i }));
  expect(await screen.findByText('Yoga Relajante')).toBeInTheDocument();
});