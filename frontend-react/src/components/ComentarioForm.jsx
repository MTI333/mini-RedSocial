// /src/components/ComentarioForm.jsx (¡Archivo Nuevo!)

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

/**
 * Componente de Formulario para crear un Comentario.
 * Recibe una prop: 'onComentarioSubmit' (función a la que llama al enviar)
 */
export default function ComentarioForm({ onComentarioSubmit }) {
  
  // Usamos useForm para validación
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  
  // Estado de carga local del formulario
  const [cargando, setCargando] = useState(false);

  /**
   * 'data' = { nombre, correo, cuerpo }
   * Esta función es llamada por 'handleSubmit' SOLO si el formulario es válido
   */
  const onSubmit = async (data) => {
    setCargando(true);
    try {
      // Llamamos a la función "handler" del padre (PublicacionDetalle)
      // y le pasamos los datos del formulario
      await onComentarioSubmit(data);
      
      // Si el envío es exitoso, limpiamos el formulario
      reset(); 
    } catch (error) {
      // Si el padre (onComentarioSubmit) lanza un error,
      // la UI ya mostrará la Alerta.
      // Aquí solo nos aseguramos de no limpiar el formulario
      // para que el usuario pueda reintentar.
    } finally {
      setCargando(false);
    }
  };

  return (
    // Reutilizamos la clase 'formulario' y le damos estilo
    <form 
      className="formulario" 
      onSubmit={handleSubmit(onSubmit)} 
      style={{ marginTop: '1rem', maxWidth: '100%' }}
    >
      <h4>Dejar un comentario</h4>
      
      {/* Campo Nombre */}
      <input
        {...register("nombre", { required: "El nombre es obligatorio" })}
        placeholder="Tu nombre"
      />
      {errors.nombre && <p className="error-validacion">{errors.nombre.message}</p>}

      {/* Campo Correo */}
      <input
        {...register("correo", { 
          required: "El correo es obligatorio",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Formato de correo inválido"
          }
        })}
        placeholder="Tu correo"
      />
      {errors.correo && <p className="error-validacion">{errors.correo.message}</p>}

      {/* Campo Cuerpo */}
      <textarea
        {...register("cuerpo", { required: "El comentario no puede estar vacío" })}
        placeholder="Escribe tu comentario..."
      />
      {errors.cuerpo && <p className="error-validacion">{errors.cuerpo.message}</p>}

      <button type="submit" disabled={cargando}>
        {cargando ? 'Enviando...' : 'Comentar'}
      </button>
    </form>
  );
}