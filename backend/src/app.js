// /src/app.js

const express = require('express');
const app = express();
const cors = require('cors');

// --- CAMBIO IMPORTANTE ---
// Ya no importamos 'sequelize' solo.
// Importamos la instancia Y los modelos ya listos desde db.js
const { sequelize, Usuario, Publicacion, Comentario } = require('./db');

// Middlewares
app.use(cors());
app.use(express.json());


// Rutas
const usuariosRoutes = require('./routes/usuarios.routes');
const publicacionesRoutes = require('./routes/publicaciones.routes');
const comentariosRoutes = require('./routes/comentarios.routes');

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/publicaciones', publicacionesRoutes);
app.use('/api/comentarios', comentariosRoutes);

// Middleware 404 para rutas inexistentes (Perfecto)
app.use((req, res, next) => {
  res.status(404).json({ error: true, mensaje: 'Ruta no encontrada' });
});

// Middleware de manejo de errores (Perfecto)
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

// Sincronizar modelos y levantar servidor
async function main() {
  try {
    // Usamos la instancia 'sequelize' importada de db.js
    // force: true es genial para desarrollo (borra y recrea tablas)
    await sequelize.sync({ force: true }); 
    console.log('Base de datos sincronizada correctamente.');

    app.listen(4000, () => {
      console.log('🚀 Servidor corriendo en http://localhost:4000');
    });
  } catch (error) {
    console.error('Error al sincronizar la base de datos:', error);
  }
}

main();