// /src/pages/Usuarios.jsx

import React, { useEffect, useState } from 'react';
import Modal from 'react-modal'; 
import { getUsuarios, eliminarUsuarioPorId } from '../services/api.js'; 
import Cargando from '../components/Cargando.jsx';
import UsuarioCard from '../components/UsuarioCard.jsx';
import FormularioUsuario from '../FormularioUsuario.jsx'; 

// --- ¡NUEVO! (Consigna 4) ---
// Importamos el nuevo componente de Alerta
import Alerta from '../components/Alerta.jsx';

Modal.setAppElement('#root'); 

export default function Usuarios() {
  
  // --- Estados (Fusionados) ---
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // (Consigna 4) 'error' ahora guarda el *mensaje* de error
  const [error, setError] = useState(null); 
  
  // (Consigna 1) Estado de paginación
  const [pagina, setPagina] = useState(1);
  const LIMITE_POR_PAGINA = 5; // Requerido por la consigna

  // (Parte 1) Estado del modal
  const [modalAbierto, setModalAbierto] = useState(false);

  /**
   * (Consigna 1) Lógica de Fetch paginada
   */
  const fetchUsuarios = async (paginaActual, mounted = true) => {
    try {
      setCargando(true);
      setError(null); // Limpiamos errores anteriores
      
      const res = await getUsuarios({ 
        pagina: paginaActual, 
        limite: LIMITE_POR_PAGINA 
      });

      if (!mounted) return;
      setUsuarios(res.data || []);
    } catch (err) {
      // --- ¡NUEVO! (Consigna 4) ---
      // El 'catch' ahora recibe el error normalizado de api.js
      if (mounted) setError(err.mensaje); 
      console.error(err);
    } finally {
      if (mounted) setCargando(false);
    }
  };

  /**
   * (Consigna 1) useEffect que depende de 'pagina'
   */
  useEffect(() => {
    let mounted = true;
    fetchUsuarios(pagina, mounted);
    return () => { mounted = false; };
  }, [pagina]); 

  
  // (Consigna 1) Lógica de paginación
  const handleSiguiente = () => {
    setPagina(paginaActual => paginaActual + 1);
  };
  const handleAnterior = () => {
    setPagina(paginaActual => paginaActual - 1);
  };

  const deshabilitarAnterior = pagina === 1;
  const deshabilitarSiguiente = usuarios.length < LIMITE_POR_PAGINA;

  // (Parte 1) Lógica de CRUD
  const handleEliminarUsuario = async (idUsuario) => {
    try {
      setError(null); 
      await eliminarUsuarioPorId(idUsuario);
      
      setUsuarios(usuariosActuales => 
        usuariosActuales.filter(u => u.id !== idUsuario)
      );
    } catch (err) {
      // --- ¡NUEVO! (Consigna 4) ---
      setError(err.mensaje);
      console.error(err);
    }
  };

  const handleUsuarioCreado = (nuevoUsuario) => {
    // Para la paginación, lo ideal sería recargar la página 1
    // pero para mejor UX, lo agregamos al inicio de la lista actual.
    setUsuarios(prev => [nuevoUsuario, ...prev]); 
    setModalAbierto(false);
  };


  // --- Renderizado (Consigna 4) ---
  
  if (cargando) {
    return <Cargando mensaje="Cargando usuarios..." />;
  }

  // --- ¡NUEVO! (Consigna 4) ---
  // Renderizado de error usando el componente Alerta
  if (error && usuarios.length === 0) {
    return <Alerta mensaje={error} />;
  }

  return (
    <section>
      <h2>Usuarios</h2>
      
      {/* Mostramos errores de API (ej: al eliminar) sin ocultar la lista */}
      {error && <Alerta mensaje={error} />}

      {/* (Parte 1) Botón y Modal */}
      <button onClick={() => setModalAbierto(true)} className="btn-crear">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 5v14m7-7H5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Crear nuevo usuario
      </button>
      <Modal
        isOpen={modalAbierto}
        onRequestClose={() => setModalAbierto(false)}
        contentLabel="Crear Usuario"
        className="modal"
        overlayClassName="modal-overlay"
      >
        <FormularioUsuario
          onCreado={handleUsuarioCreado}
        />
      </Modal>

      {/* (Consigna 1) Controles de Paginación */}
      <div className="paginacion-controles">
        <button onClick={handleAnterior} disabled={deshabilitarAnterior}>
          &laquo; Anterior
        </button>
        <span>Página {pagina}</span>
        <button onClick={handleSiguiente} disabled={deshabilitarSiguiente}>
          Siguiente &raquo;
        </button>
      </div>

      {/* (Consigna 1) Lista o Estado Vacío */}
      {usuarios.length === 0 && !cargando ? (
        <p>No hay usuarios para mostrar.</p>
      ) : (
        <div className="grid-usuarios">
          {usuarios.map(u => (
            <UsuarioCard 
              key={u.id} 
              usuario={u} 
              // (Parte 1) Funcionalidad de eliminar
              onEliminar={handleEliminarUsuario} 
            />
          ))}
        </div>
      )}
    </section>
  );
}