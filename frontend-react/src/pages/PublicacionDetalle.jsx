// /src/pages/PublicacionDetalle.jsx (Modificado para Consigna 5)

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

// --- CAMBIO 1: Importar todo lo necesario ---
import { 
  getPublicacionPorId, 
  getComentariosPorPublicacionId,
  crearComentario,  // <- Consigna 5
  eliminarComentario // <- Consigna 5
} from '../services/api.js';
import Cargando from '../components/Cargando.jsx';
import Alerta from '../components/Alerta.jsx'; // <- Consigna 4
import ComentarioForm from '../components/ComentarioForm.jsx'; // <- Consigna 5

export default function PublicacionDetalle() {
  const { id: publicacionId } = useParams(); // Renombramos 'id' a 'publicacionId'

  const [publicacion, setPublicacion] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // --- CAMBIO 2: 'error' ahora es 'errorPagina' ---
  // Usaremos un 'errorComentarios' separado para la Alerta
  const [errorPagina, setErrorPagina] = useState(null);
  const [errorComentarios, setErrorComentarios] = useState(null);


  // useEffect de carga (sin cambios, carga la página)
  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        setCargando(true);
        setErrorPagina(null);
        setErrorComentarios(null);

        const [pubResult, comResult] = await Promise.allSettled([
          getPublicacionPorId(publicacionId),
          getComentariosPorPublicacionId(publicacionId)
        ]);

        if (!mounted) return;

        if (pubResult.status === 'fulfilled') {
          setPublicacion(pubResult.value.data);
        } else {
          console.error('Error al cargar publicación:', pubResult.reason);
          throw new Error(pubResult.reason.mensaje || 'No se pudo cargar la publicación.');
        }

        if (comResult.status === 'fulfilled') {
          setComentarios(comResult.value.data);
        } else {
          console.error('Error al cargar comentarios:', comResult.reason);
          setErrorComentarios(comResult.reason.mensaje || 'No se pudieron cargar los comentarios.');
        }

      } catch (err) {
        if (mounted) setErrorPagina(err.message);
      } finally {
        if (mounted) setCargando(false);
      }
    };

    fetchData();
    return () => { mounted = false; };
  }, [publicacionId]);

  
  // --- CAMBIO 3: Handler Optimista para CREAR Comentario ---
  const handleCrearComentario = async (dataForm) => {
    setErrorComentarios(null); // Limpiamos errores viejos

    // 1. Crear 'comentario temporal' para la UI
    const tempId = Date.now(); // ID temporal único
    const comentarioOptimista = {
      ...dataForm,
      id: tempId, 
    };

    // 2. Actualizar UI inmediatamente (Optimista)
    // Añadimos el nuevo comentario al *final* de la lista
    setComentarios(prevComentarios => [...prevComentarios, comentarioOptimista]);

    try {
      // 3. Llamar a la API
      const res = await crearComentario(publicacionId, dataForm);
      
      // 4. Reemplazar comentario temporal con el real de la API
      setComentarios(prevComentarios => 
        prevComentarios.map(c => 
          c.id === tempId ? res.data : c // Reemplazamos el temp por el real
        )
      );

    } catch (err) {
      // 5. Rollback en caso de error
      setErrorComentarios(err.mensaje); // Mostrar <Alerta>
      // Quitar el comentario temporal que falló
      setComentarios(prevComentarios => 
        prevComentarios.filter(c => c.id !== tempId)
      );
      // Relanzamos el error para que el Formulario (hijo) sepa que falló
      throw err; 
    }
  };


  // --- CAMBIO 4: Handler Optimista para ELIMINAR Comentario ---
  const handleEliminarComentario = async (idComentario) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este comentario?")) {
      return;
    }

    setErrorComentarios(null);

    // 1. Guardar estado actual (para rollback)
    const comentariosOriginales = [...comentarios];
    
    // 2. Actualizar UI inmediatamente (Optimista)
    setComentarios(prevComentarios => 
      prevComentarios.filter(c => c.id !== idComentario)
    );

    try {
      // 3. Llamar a la API
      await eliminarComentario(idComentario);
      // Si tiene éxito, no hacemos nada, la UI ya está actualizada.
    
    } catch (err) {
      // 4. Rollback en caso de error
      setErrorComentarios(err.mensaje); // Mostrar <Alerta>
      // Restaurar la lista original
      setComentarios(comentariosOriginales);
    }
  };


  // --- Renderizado de Estados ---
  if (cargando) {
    return <Cargando mensaje="Cargando publicación..." />;
  }

  if (errorPagina) {
    return <Alerta mensaje={errorPagina} />;
  }

  return (
    <section>
      {/* 1. Detalles de la Publicación */}
      {publicacion && (
        <article className="publicacion-item" style={{ marginBottom: '2rem' }}>
          <h2>{publicacion.titulo}</h2>
          <p style={{ whiteSpace: 'pre-wrap' }}>{publicacion.cuerpo}</p>
        </article>
      )}
      
      {/* 2. Sección de Comentarios */}
      <section className="comentarios-seccion">
        <h3>Comentarios</h3>
        
        {/* --- CAMBIO 5: Renderizar el Formulario --- */}
        <ComentarioForm onComentarioSubmit={handleCrearComentario} />

        {/* --- CAMBIO 6: Renderizar la Alerta de Comentarios --- */}
        {errorComentarios && <Alerta mensaje={errorComentarios} />}

        {/* Estado 4: Sin comentarios (si no está cargando) */}
        {!cargando && comentarios.length === 0 ? (
          <p style={{marginTop: '1rem'}}>Sin comentarios todavía.</p>
        ) : (
          <ul className="lista-comentarios">
            {comentarios.map(com => (
              <li key={com.id} className="comentario-item">
                <div className="comentario-header">
                  <strong>{com.nombre}</strong>
                  <small>({com.correo})</small>
                </div>
                <p>{com.cuerpo}</p>
                
                {/* --- CAMBIO 7: Botón Eliminar --- */}
                <button 
                  onClick={() => handleEliminarComentario(com.id)}
                  className="btn-eliminar-comentario" // Clase para estilo
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}