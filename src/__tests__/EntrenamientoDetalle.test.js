import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import EntrenamientoDetalle from '../pages/EntrenamientoDetalle';

test('debe mostrar los detalles del entrenamiento', async () => {
  render(
    <MemoryRouter initialEntries={['/entrenamiento/1']}>
      <Routes>
        <Route path="/entrenamiento/:id" element={<EntrenamientoDetalle />} />
      </Routes>
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText(/Cardio Intenso/i)).toBeInTheDocument();
  });

  expect(screen.getByText('Correr')).toBeInTheDocument();
  expect(screen.getByText('300 kcal')).toBeInTheDocument();
});

test('debe mostrar "no encontrado" si el ID no existe', async () => {
  render(
    <MemoryRouter initialEntries={['/entrenamiento/999']}>
      <Routes>
        <Route path="/entrenamiento/:id" element={<EntrenamientoDetalle />} />
      </Routes>
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText(/no encontrado/i)).toBeInTheDocument();
  });
});