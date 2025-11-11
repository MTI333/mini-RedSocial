// /src/FormularioPublicacion.jsx

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { crearPublicacion } from './services/api'; 

/**
 * Componente de Formulario (con React Hook Form)
 * para crear una nueva Publicación.
 */
export default function FormularioPublicacion({ usuarioId, onCreado }) {
  
  // --- Estados de UX ---
  // react-hook-form maneja los campos, pero nosotros manejamos los errores/carga
  const [cargando, setCargando] = useState(false);
  const [errorApi, setErrorApi] = useState(null);
  // --- Configuración de React Hook Form ---
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  /**
   * Esta es la función que se ejecuta al enviar el formulario.
   * 'data' contiene los valores del formulario (ej: { titulo: '...', cuerpo: '...' })
   */
  const onSubmit = async (data) => {
    
    setCargando(true);
    setErrorApi(null);

    // Creamos el objeto completo para enviar al backend
    const datosNuevaPublicacion = {
      titulo: data.titulo,
      cuerpo: data.cuerpo,
      usuarioId: usuarioId // El ID que nos pasaron por props
    };

    try {
      // Llamamos a la función que importamos de 'api.js'
      const res = await crearPublicacion(datosNuevaPublicacion);
      onCreado(res.data);// Si todo sale bien, avisamos al padre (Publicaciones.jsx)
      reset();// Limpiamos el formulario

    } catch (err) {
      console.error('Error al crear publicación:', err);// log para el error al crear la publicacion
      const mensajeError = err.response?.data?.mensaje || 'No se pudo crear la publicación.';
      setErrorApi(mensajeError);
    
    } finally {
      setCargando(false);
    }
  };

  return (
    // 'handleSubmit(onSubmit)' es la magia de react-hook-form.
    // Llama a nuestra función 'onSubmit' solo si el formulario es válido.
    <form className="formulario" onSubmit={handleSubmit(onSubmit)}>
      <h3>Crear Nueva Publicación</h3>
      
      {/* Campo Título */}
      <div>
        <label htmlFor="titulo">Título:</label>
        <input
          id="titulo"
          {...register("titulo", { required: "El título es obligatorio" })}
          placeholder="El título de tu publicación"
        />
        {/* Muestra de errores de validación de RHF */}
        {errors.titulo && <p className="error" style={{ fontSize: '0.8rem', marginTop: '4px' }}>{errors.titulo.message}</p>}
      </div>

      {/* Campo Cuerpo */}
      <div>
        <label htmlFor="cuerpo">Cuerpo:</label>
        <textarea
          id="cuerpo"
          {...register("cuerpo", { required: "El cuerpo no puede estar vacío" })}
          placeholder="Escribe tu publicación aquí..."
        />
        {errors.cuerpo && <p className="error" style={{ fontSize: '0.8rem', marginTop: '4px' }}>{errors.cuerpo.message}</p>}
      </div>

      {/* Botón de envío */}
      <button type="submit" disabled={cargando}>
        {cargando ? 'Publicando...' : 'Publicar'}
      </button>

      {/* Muestra de errores de la API */}
      {errorApi && <p className="error" style={{ marginTop: '1rem' }}>{errorApi}</p>}
    </form>
  );
}