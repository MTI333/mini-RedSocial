// /src/components/UsuarioCard.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Para el botón de "Ver publicaciones"

/**
 * Este es el componente "Tarjeta de Usuario" (Hijo).
 * Muestra la información de UN solo usuario.
 * * Recibe 2 props del "Padre" (Usuarios.jsx):
 * 1. 'usuario': El objeto { id, nombre, correo, ciudad }
 * 2. 'onEliminar': La *función* (handleEliminarUsuario) que sabe cómo borrar.
 */
export default function UsuarioCard({ usuario, onEliminar }) {
  
  // Extraemos los datos del prop 'usuario' para usarlos más fácil
  const { id, nombre, correo, ciudad } = usuario;

  /**
   * Manejador local para el clic del botón de eliminar.
   * Se ejecuta solo cuando se hace clic en el botón de *esta* tarjeta.
   */
  const handleBotonEliminarClick = (e) => {
    // e.preventDefault() previene cualquier comportamiento por defecto del botón
    e.preventDefault(); 
    
    // ¡Buena práctica! Pedir confirmación antes de una acción destructiva.
    const confirmar = window.confirm(
      `¿Estás seguro de que deseas eliminar a ${nombre}? Esta acción no se puede deshacer.`
    );

    if (confirmar) {
      // Si el usuario hace clic en "Aceptar":
      // Llamamos a la función 'onEliminar' (que nos pasó el "Padre") 
      // y le pasamos el 'id' de *este* usuario en particular.
      onEliminar(id);
    }
  };

  return (
    // 'article' es semánticamente correcto para una "tarjeta"
    <article className="usuario-card"> 
      
      {/* Sección de información */}
      <div className="usuario-info">
        <h3>{nombre}</h3>
        <p><strong>Correo:</strong> {correo}</p>
        <p><strong>Ciudad:</strong> {ciudad}</p>
      </div>
      
      {/* Sección de acciones (botones) */}
      <div className="usuario-acciones">
        
        {/* Este es el Link que ya tenías (o deberías tener) */}
        <Link 
          to={`/usuarios/${id}/publicaciones`} 
          className="btn-ver-publicaciones"
        >
          Ver publicaciones
        </Link>

        {/* --- ¡AQUÍ ESTÁ EL BOTÓN DE ELIMINAR! --- */}
        {/* Este botón, al hacerle clic, ejecuta el manejador local */}
        <button 
          onClick={handleBotonEliminarClick} 
          className="btn-eliminar" // Le damos una clase para CSS
        >
          {/* Opcional: Icono (como el que usaste para "Crear") */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          Eliminar
        </button>
      </div>
    </article>
  );
}