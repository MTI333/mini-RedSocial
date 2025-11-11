// /src/components/PublicacionItem.jsx (Modificado)

import React from 'react';
// --- ¡NUEVO! Importamos Link ---
import { Link } from 'react-router-dom';

export default function PublicacionItem({ publicacion }) {
  
  // Lógica para mostrar el nombre del autor
  const autorNombre = publicacion.Usuario 
    ? publicacion.Usuario.nombre 
    : 'Autor desconocido';

  return (
    <article className="publicacion-item">
      
      {/* --- ¡NUEVO! El título ahora es un Link --- */}
      {/* Envolvemos el H3 en un Link que dirige a la nueva ruta */}
      <Link to={`/publicaciones/${publicacion.id}`}>
        <h3>{publicacion.titulo}</h3>
      </Link>
      
      <p>{publicacion.cuerpo}</p>
      
      <small style={{ color: 'var(--color-texto-secundario)' }}>
        Por: {autorNombre}
      </small>
    </article>
  );
}