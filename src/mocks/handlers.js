import { rest, graphql } from 'msw';

const entrenamientos = [
  { id: '1', titulo: 'Cardio Intenso', duracion: '30 min', categoria: 'Cardio', imagen: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400' },
  { id: '2', titulo: 'Fuerza Total', duracion: '45 min', categoria: 'Fuerza', imagen: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400' },
  { id: '3', titulo: 'Yoga Relajante', duracion: '60 min', categoria: 'Flexibilidad', imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400' },
  { id: '4', titulo: 'HIIT Quema Grasa', duracion: '20 min', categoria: 'Cardio', imagen: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400' },
];

const detallesEntrenamientos = {
  '1': { ejercicios: [{ nombre: 'Correr', repeticiones: '20 min' }, { nombre: 'Saltar la cuerda', repeticiones: '10 min' }], caloriasQuemadas: 300 },
  '2': { ejercicios: [{ nombre: 'Sentadillas', repeticiones: '3x15' }, { nombre: 'Flexiones', repeticiones: '3x12' }], caloriasQuemadas: 250 },
  '3': { ejercicios: [{ nombre: 'Postura del árbol', repeticiones: '5 min' }, { nombre: 'Saludo al sol', repeticiones: '10 min' }], caloriasQuemadas: 150 },
  '4': { ejercicios: [{ nombre: 'Burpees', repeticiones: '4x10' }, { nombre: 'Mountain climbers', repeticiones: '4x20' }], caloriasQuemadas: 400 },
};

export const handlers = [
  rest.get('/api/entrenamientos', (req, res, ctx) => {
    return res(ctx.json(entrenamientos));
  }),

  graphql.query('GetDetalles', (req, res, ctx) => {
    const { id } = req.variables;
    const detalles = detallesEntrenamientos[id] || { ejercicios: [], caloriasQuemadas: 0 };
    return res(
      ctx.data({
        detalles: {
          ejercicios: detalles.ejercicios,
          caloriasQuemadas: detalles.caloriasQuemadas,
        },
      })
    );
  }),
];