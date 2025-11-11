// /src/FormularioUsuario.jsx

import React, { useState } from 'react';

// Importamos la *función nombrada* 'crearUsuario' usando llaves {}
import { crearUsuario } from './services/api'; 

/**
 * Componente de Formulario para crear un nuevo Usuario.
 *
 * Recibe una prop:
 * - onCreado: Una función que se llama cuando el usuario se crea con éxito.
 */
export default function FormularioUsuario({ onCreado }) {
  
  // --- Estados del Formulario ---
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [ciudad, setCiudad] = useState('');
  
  // Estados para la UX (Manejo de carga y errores)
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Manejador para el envío (submit) del formulario.
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevenimos la recarga de la página
    
    setCargando(true);
    setError(null);

    const datosNuevoUsuario = {
      nombre,
      correo,
      ciudad,
    };

    try {
      const res = await crearUsuario(datosNuevoUsuario);// Llamamos directamente a la función 'crearUsuario' importada
      onCreado(res.data);// Si todo salió bien, llamamos a la función 'onCreado' del "Padre"
    } catch (err) {
      console.error('Error al crear usuario:', err);
      const mensajeError = err.response?.data?.mensaje || 'No se pudo crear el usuario. Intente nuevamente.';
      setError(mensajeError);

    } finally {
      setCargando(false);
    }
  };

  return (
    // Usamos las clases CSS 
    <form className="formulario" onSubmit={handleSubmit}>
      <h3>Crear Nuevo Usuario</h3>
      
      {/* Campo Nombre */}
      <div>
        <label htmlFor="nombre">Nombre:</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          placeholder="Ej: Ada Lovelace"
        />
      </div>

      {/* Campo Correo */}
      <div>
        <label htmlFor="correo">Correo:</label>
        <input
          type="email"
          id="correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
          placeholder="Ej: ada@correo.com"
        />
      </div>

      {/* Campo Ciudad */}
      <div>
        <label htmlFor="ciudad">Ciudad:</label>
        <input
          type="text"
          id="ciudad"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          required
          placeholder="Ej: Londres"
        />
      </div>

      {/* Botón de envío */}
      <button type="submit" disabled={cargando}>
        {cargando ? 'Creando...' : 'Crear Usuario'}
      </button>

      {/* Muestra de errores del formulario */}
      {error && <p className="error" style={{ marginTop: '1rem' }}>{error}</p>}
    </form>
  );
}