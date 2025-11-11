/*
 * backend/src/db.js
 *
 * Configuración central de Sequelize.
 */

const { Sequelize } = require('sequelize');

// Configuración de Sequelize con SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  // --- CAMBIO ---
  // Lo sacamos de /src para que quede en la raíz del backend. Es más limpio.
  storage: './database.sqlite', 
  logging: false 
});

// Importar modelos
// Pasamos la instancia de sequelize a cada función de modelo
const Usuario = require('./models/Usuario')(sequelize);
const Publicacion = require('./models/Publicacion')(sequelize);
const Comentario = require('./models/Comentario')(sequelize);

// --- Definición de Asociaciones (Relaciones) ---
// ¡Esto está perfecto como lo tenías!
// Las opciones 'onDelete: CASCADE' y 'allowNull: false' son excelentes
// y cumplen 100% con la consigna.

// Relación: Usuario <-> Publicacion (Uno a Muchos)
Usuario.hasMany(Publicacion, { 
  foreignKey: { name: 'usuarioId', allowNull: false },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Publicacion.belongsTo(Usuario, { 
  foreignKey: { name: 'usuarioId', allowNull: false } 
});

// Relación: Publicacion <-> Comentario (Uno a Muchos)
Publicacion.hasMany(Comentario, { 
  foreignKey: { name: 'publicacionId', allowNull: false },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Comentario.belongsTo(Publicacion, { 
  foreignKey: { name: 'publicacionId', allowNull: false }
});

// --- Fin de Asociaciones ---

// Función para probar la conexión
async function probarConexion() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a SQLite establecida correctamente.');
  } catch (error) {
    console.error('❌ Error al conectar con SQLite:', error);
  }
}

// Llama a la función de prueba
probarConexion();

// Exportar la conexión y los modelos para usarlos en otras partes de la app
module.exports = {
  sequelize,
  Usuario,       // Exportamos el modelo inicializado
  Publicacion,   // Exportamos el modelo inicializado
  Comentario     // Exportamos el modelo inicializado
};