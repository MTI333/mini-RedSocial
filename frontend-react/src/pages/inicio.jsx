// /src/pages/Inicio.jsx

import React, { useState, useEffect } from 'react';
import { getPublicaciones } from '../services/api'; // El servicio que creamos
import PublicacionItem from '../components/PublicacionItem'; // El componente que creamos
import Cargando from '../components/Cargando'; // Reutilizamos el componente de carga

/**
 * Página de Inicio, ahora funciona como un "feed"
 * de todas las publicaciones.
 */
export default function Inicio() {
  // 1. Estados para manejar los datos, carga y errores
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // 2. Función para cargar las publicaciones
  const fetchPublicaciones = async (mounted = true) => {
    try {
      setCargando(true);
      setError(null);
      
      // Llamamos a la nueva función de la API
      const res = await getPublicaciones(); 
      
      if (!mounted) return;
      setPublicaciones(res.data || []);
      
    } catch (err) {
      if (mounted) setError('No se pudieron cargar las publicaciones.');
      console.error(err);
    } finally {
      if (mounted) setCargando(false);
    }
  };

  // 3. useEffect para llamar a la función al montar el componente
  useEffect(() => {
    let mounted = true;
    fetchPublicaciones(mounted);
    return () => { mounted = false; };
  }, []); // El array vacío [] asegura que se ejecute solo una vez

  // 4. Renderizado condicional
  if (cargando) {
    return <Cargando mensaje="Cargando publicaciones..." />;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <section>
      <h2>Últimas Publicaciones</h2>
      
      {/* Contenedor para el "feed" */}
      <div className="feed-container">
        {publicaciones.length === 0 ? (
          <p>Aún no hay publicaciones para mostrar.</p>
        ) : (
          // 5. Mapeamos los resultados y usamos el nuevo componente
          publicaciones.map(pub => (
            <PublicacionItem key={pub.id} publicacion={pub} />
          ))
        )}
      </div>
    </section>
  );
}