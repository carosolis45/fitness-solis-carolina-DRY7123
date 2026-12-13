import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { obtenerDetallesGraphQL } from '../services/apiGraphQLDetalles';
import { obtenerEntrenamientos } from '../services/apiRestEntrenamientos';

export default function EntrenamientoDetalle() {
  const { id } = useParams();
  const [detalles, setDetalles] = useState(null);
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      obtenerEntrenamientos(),
      obtenerDetallesGraphQL(id)
    ])
      .then(([lista, det]) => {
        setEntrenamiento(lista.find(e => e.id === id));
        setDetalles(det);
      })
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) return <div className="text-center mt-20 text-xl text-[#4caf50]">Cargando detalles... 💪</div>;
  if (error) return <div className="text-center mt-20 text-red-500">Error al cargar el detalle.</div>;
  if (!entrenamiento) return <div className="text-center mt-20 text-red-500">Entrenamiento no encontrado.</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-[#1e1e1e] border border-[#333] rounded-xl shadow-lg text-white">
      <header className="border-b border-[#444] pb-4 mb-6">
        <h2 className="text-3xl font-bold text-[#4caf50]">{entrenamiento.titulo}</h2>
        <p className="text-gray-400 mt-2">Duración: {entrenamiento.duracion} | Categoría: {entrenamiento.categoria}</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-bold mb-3">🏋️ Ejercicios</h3>
          {detalles?.ejercicios.map((ej, i) => (
            <div key={i} className="bg-[#121212] p-4 rounded-lg border border-[#333] mb-3">
              <p className="font-bold text-[#4caf50]">{ej.nombre}</p>
              <p className="text-sm text-gray-400">Repeticiones: {ej.repeticiones}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-xl font-bold mb-3">🔥 Calorías Quemadas</h3>
          <div className="bg-[#121212] p-4 rounded-lg border border-[#333]">
            <p className="text-3xl font-bold text-[#4caf50]">{detalles?.caloriasQuemadas} kcal</p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/" className="text-[#90caf9] hover:underline">← Volver a entrenamientos</Link>
      </div>
    </div>
  );
}