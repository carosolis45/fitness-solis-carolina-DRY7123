import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EntrenamientoCard from '../components/EntrenamientoCard';

test('debe mostrar el título y categoría del entrenamiento', () => {
  const entrenamientoMock = { id: '1', titulo: 'Cardio Intenso', duracion: '30 min', categoria: 'Cardio', imagen: null };
  render(
    <MemoryRouter>
      <EntrenamientoCard entrenamiento={entrenamientoMock} />
    </MemoryRouter>
  );
  expect(screen.getByText('Cardio Intenso')).toBeInTheDocument();
  expect(screen.getByText('Cardio')).toBeInTheDocument();
});