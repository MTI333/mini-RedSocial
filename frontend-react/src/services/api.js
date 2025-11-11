// /src/services/api.js

import axios from 'axios';

/**
 * 1. Instancia de Axios
 * (Esto lo tenías perfecto)
 */
const api = axios.create({
  baseURL: 'http://localhost:4000/api', // Apunta al backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- ¡NUEVO! (Consigna 4) ---
/**
 * 2. Interceptor de Respuestas de Error
 * Esto se ejecuta automágicamente en CADA petición que falla (4xx, 5xx).
 * Cumple el requisito de "normalizar errores".
 */
api.interceptors.response.use(
  // Función para respuestas exitosas (2xx):
  // No hacemos nada, solo la dejamos pasar.
  (response) => response,
  
  // Función para respuestas de error (4xx, 5xx):
  (error) => {
    // 1. Creamos el objeto de error normalizado
    const errorNormalizado = {
      error: true,
      mensaje: 'Ocurrió un error inesperado. Intente nuevamente.'
    };

    // 2. Si el error vino del backend (tiene 'response')
    if (error.response) {
      // Tomamos el mensaje de error de nuestra API (ej: "Usuario no encontrado")
      if (error.response.data && error.response.data.mensaje) {
        errorNormalizado.mensaje = error.response.data.mensaje;
      }
    
    // 3. Si el error es porque no hay conexión (ej: backend caído)
    } else if (error.request) {
      errorNormalizado.mensaje = 'No se pudo conectar con el servidor. Revise su conexión.';
    
    // 4. Cualquier otro error de JavaScript
    } else if (error.message) {
      errorNormalizado.mensaje = error.message;
    }

    // 5. Devolvemos la promesa RECHAZADA pero con el error simple.
    // Ahora, el .catch(err) en tus componentes recibirá este objeto
    // en lugar del error complejo de Axios.
    return Promise.reject(errorNormalizado);
  }
);


/*
 * =========================================
 * === 3. SERVICIOS (Sin cambios) ===
 * =========================================
 * La belleza del interceptor es que no necesitamos
 * cambiar NINGUNA de estas funciones. El interceptor
 * se aplica a todas automáticamente.
 */

/* === SERVICIOS DE USUARIOS === */

export const getUsuarios = (params = {}) => {
  return api.get('/usuarios', { params });
};

export const getUsuarioPorId = (id) => {
  return api.get(`/usuarios/${id}`);
};

export const crearUsuario = (datosUsuario) => {
  return api.post('/usuarios', datosUsuario);
};

export const eliminarUsuarioPorId = (id) => {
  return api.delete(`/usuarios/${id}`);
};

export const getPublicacionesPorUsuarioId = (idUsuario) => {
  return api.get(`/usuarios/${idUsuario}/publicaciones`);
};


/* === SERVICIOS DE PUBLICACIONES === */

export const getPublicaciones = (params = {}) => {
  return api.get('/publicaciones', { params });
};

export const getPublicacionPorId = (id) => {
  return api.get(`/publicaciones/${id}`);
};

export const crearPublicacion = (datosPublicacion) => {
  return api.post('/publicaciones', datosPublicacion);
};

export const eliminarPublicacion = (id) => {
  return api.delete(`/publicaciones/${id}`);
};

/* === SERVICIOS DE COMENTARIOS === */

export const getComentariosPorPublicacionId = (idPublicacion) => {
  return api.get(`/publicaciones/${idPublicacion}/comentarios`);
};

export const crearComentario = (idPublicacion, datosComentario) => {
  return api.post(`/publicaciones/${idPublicacion}/comentarios`, datosComentario);
};

export const eliminarComentario = (idComentario) => {
  return api.delete(`/comentarios/${idComentario}`);
};