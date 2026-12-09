import { useState, useEffect } from 'react';
import { obtenerEntrenamientos } from '../services/apiRestEntrenamientos';
import EntrenamientoCard from '../components/EntrenamientoCard';

export default function Home() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    obtenerEntrenamientos()
      .then(data => setEntrenamientos(data))
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <div className="text-center mt-20 text-xl text-[#4caf50]">Cargando entrenamientos... 🏋️</div>;
  if (error) return <div className="text-center mt-20 text-red-500">Error al cargar los entrenamientos.</div>;

  return (
    <div className="max-w-6xl mx-auto p-5 pb-24">
      <header className="bg-gradient-to-br from-[#0d47a1] to-[#1976d2] text-white p-8 rounded-xl mb-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">🏋️ Fitness Tracker</h1>
        <p className="text-[#90caf9] text-lg">Sigue tus entrenamientos</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {entrenamientos.map(ent => (
          <EntrenamientoCard key={ent.id} entrenamiento={ent} />
        ))}
      </div>
    </div>
  );
}