// /src/pages/publicaciones.jsx

import React, { useEffect, useState, useMemo } from 'react';
// --- CAMBIO 1: Importar 'useSearchParams' ---
import { useParams, Link, useSearchParams } from 'react-router-dom';

import { getPublicacionesPorUsuarioId, getUsuarioPorId } from '../services/api.js'; 
import Cargando from '../components/Cargando.jsx';
import FormularioPublicacion from '../FormularioPublicacion.jsx';
import PublicacionItem from '../components/PublicacionItem.jsx';
// (En Consigna 4 crearemos e importaremos 'Alerta.jsx')
// import Alerta from '../components/Alerta.jsx';

/**
 * Función helper para ordenar la lista de publicaciones en el cliente
 */
const ordenarPublicaciones = (publicaciones, orden) => {
  // Hacemos una copia para no mutar el estado original
  const publicacionesCopia = [...publicaciones];
  
  switch (orden) {
    case 'fecha_desc':
      // Por defecto ya vienen así del backend, pero re-aseguramos
      return publicacionesCopia.sort((a, b) => b.id - a.id);
    case 'fecha_asc':
      return publicacionesCopia.sort((a, b) => a.id - b.id);
    case 'titulo_az':
      return publicacionesCopia.sort((a, b) => a.titulo.localeCompare(b.titulo));
    case 'titulo_za':
      return publicacionesCopia.sort((a, b) => b.titulo.localeCompare(a.titulo));
    default:
      return publicacionesCopia;
  }
};


export default function Publicaciones() {
  const { id } = useParams();
  
  // --- Estados de Datos ---
  // 'publicaciones' es la lista *original* que NO se modifica
  const [publicaciones, setPublicaciones] = useState([]); 
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // --- CAMBIO 2: 'useSearchParams' ---
  // Este hook nos da los parámetros de la URL y una función para cambiarlos
  const [searchParams, setSearchParams] = useSearchParams();

  // Obtenemos los valores de la URL (o valores por defecto)
  const filtro = searchParams.get('filtro') || '';
  const orden = searchParams.get('orden') || 'fecha_desc'; // Valor por defecto

  /**
   * --- CAMBIO 3: Handlers para actualizar la URL ---
   * Estas funciones NO actualizan un estado, actualizan la URL.
   */
  const handleFiltroChange = (e) => {
    const nuevoFiltro = e.target.value;
    // Actualiza la URL: mantiene 'orden' y cambia 'filtro'
    setSearchParams({ filtro: nuevoFiltro, orden });
  };
  
  const handleOrdenChange = (e) => {
    const nuevoOrden = e.target.value;
    // Actualiza la URL: mantiene 'filtro' y cambia 'orden'
    setSearchParams({ filtro, orden: nuevoOrden });
  };

  /**
   * --- 'useEffect' (Sin cambios) ---
   * Esto cumple la consigna: se ejecuta UNA SOLA VEZ al montar.
   */
  useEffect(() => {
    let mounted = true;
    async function fetchData() {
      try {
        setCargando(true);
        const [pubRes, userRes] = await Promise.all([
          getPublicacionesPorUsuarioId(id),
          getUsuarioPorId(id)
        ]);
        if (!mounted) return;
        setPublicaciones(pubRes.data || []);
        setUsuario(userRes.data || null);
      } catch (err) {
        if (mounted) setError('No se pudieron cargar las publicaciones.');
        console.error(err);
      } finally {
        if (mounted) setCargando(false);
      }
    }
    fetchData();
    return () => { mounted = false; };
  }, [id]); // Dependencia: 'id' (solo se ejecuta si cambia el usuario)

  
  /**
   * --- CAMBIO 4: 'useMemo' para la lista filtrada/ordenada ---
   * Esta es la clave del rendimiento.
   * 'publicacionesFiltradas' se recalcula *solo* si 'publicaciones', 
   * 'filtro' o 'orden' cambian.
   */
  const publicacionesFiltradasYOrdenadas = useMemo(() => {
    // 1. Aplicar filtro de texto (título o cuerpo) 
    const filtradas = publicaciones.filter(p =>
      p.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
      p.cuerpo.toLowerCase().includes(filtro.toLowerCase())
    );
    
    // 2. Aplicar orden 
    return ordenarPublicaciones(filtradas, orden);

  }, [publicaciones, filtro, orden]); // Dependencias

  // ... (tu lógica de 'onCreado' para el formulario) ...
  const handlePublicacionCreada = (nuevaPublicacion) => {
    const publicacionCompleta = {
      ...nuevaPublicacion,
      Usuario: usuario
    };
    // Actualizamos la lista ORIGINAL, 'useMemo' hará el resto
    setPublicaciones(prev => [publicacionCompleta, ...prev]);
  };


  // --- Renderizado de Estados (Consigna 2) ---
  if (cargando) return <Cargando mensaje="Cargando publicaciones..." />;
  if (error) return <p className="error">{error}</p>; // (Pendiente de Alerta.jsx)

  return (
    <section>
      <header className="pub-header">
        <h2>Publicaciones de {usuario?.nombre || `Usuario ${id}`}</h2>
        <Link to="/usuarios" className="btn-link">Volver a usuarios</Link>
      </header>
      
      <FormularioPublicacion
        usuarioId={parseInt(id)}
        onCreado={handlePublicacionCreada}
      />

      {/* --- CAMBIO 5: Controles de Filtro y Orden --- */}
      <div className="filtros-container">
        {/* Input controlado por la URL */}
        <input
          type="text"
          placeholder="Filtrar por título o cuerpo..."
          value={filtro} // El valor viene de 'searchParams'
          onChange={handleFiltroChange} // La función actualiza 'searchParams'
          className="filtro-input"
        />
        {/* Select controlado por la URL */}
        <select 
          value={orden} // El valor viene de 'searchParams'
          onChange={handleOrdenChange} // La función actualiza 'searchParams'
          className="filtro-select"
        >
          <option value="fecha_desc">Más nuevos primero</option>
          <option value="fecha_asc">Más antiguos primero</option>
          <option value="titulo_az">Título (A-Z)</option>
          <option value="titulo_za">Título (Z-A)</option>
        </select>
      </div>

      {/* --- Lista de publicaciones (Estado Vacío) --- */}
      {publicaciones.length === 0 ? (
        <p>Este usuario aún no tiene publicaciones.</p>
      ) : publicacionesFiltradasYOrdenadas.length === 0 ? (
        <p>No hay publicaciones que coincidan con el filtro.</p>
      ) : (
        <ul className="list-publicaciones">
          {publicacionesFiltradasYOrdenadas.map(p => (
            <PublicacionItem key={p.id} publicacion={p} />
          ))}
        </ul>
      )}
    </section>
  );
}