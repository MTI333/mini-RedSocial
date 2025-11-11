// /src/components/Alerta.jsx (¡Archivo Nuevo!)

import React from 'react';

/**
 * Componente reutilizable para mostrar mensajes de error.
 * Recibe una prop: 'mensaje'
 */
export default function Alerta({ mensaje }) {
  if (!mensaje) {
    return null; // Si no hay mensaje, no renderiza nada
  }

  return (
    // Reutilizamos la clase 'error' que ya definiste en el CSS
    <div className="error">
      <p>{mensaje}</p>
    </div>
  );
}