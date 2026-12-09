export const obtenerEntrenamientos = async () => {
  const response = await fetch('/api/entrenamientos');
  if (!response.ok) throw new Error('Error al obtener entrenamientos');
  return response.json();
};