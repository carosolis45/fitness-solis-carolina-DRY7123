export const obtenerDetallesGraphQL = async (entrenamientoId) => {
  const query = `
    query GetDetalles($id: ID!) {
      detalles(id: $id) {
        ejercicios { nombre repeticiones }
        caloriasQuemadas
      }
    }
  `;

  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { id: entrenamientoId } }),
  });

  const result = await response.json();
  return result.data.detalles;
};