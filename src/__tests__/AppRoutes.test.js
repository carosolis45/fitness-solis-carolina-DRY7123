import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

test('debe renderizar la página 404 para rutas no existentes', () => {
  render(
    <MemoryRouter initialEntries={['/ruta-inexistente']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/404/i)).toBeInTheDocument();
});