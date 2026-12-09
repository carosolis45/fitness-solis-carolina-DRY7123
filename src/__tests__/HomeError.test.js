import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home';
import { server } from '../mocks/server';
import { rest } from 'msw';

test('debe mostrar un error si la API falla', async () => {
  server.use(
    rest.get('/api/entrenamientos', (req, res, ctx) => {
      return res(ctx.status(500));
    })
  );

  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText(/Error al cargar/i)).toBeInTheDocument();
  });
});