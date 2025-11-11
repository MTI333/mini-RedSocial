// /src/models/Comentario.js

const { DataTypes } = require('sequelize');
// const { sequelize } = require('../db'); // <-- CAMBIO: Eliminado (innecesario)

// Modelo Comentario
module.exports = (sequelize) => { // Recibe 'sequelize' como parámetro
  return sequelize.define('Comentario', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    // <-- CAMBIO: 'publicacionId' fue eliminado.
    // Sequelize lo añadirá automáticamente cuando hagamos la asociación
    // (Publicacion.hasMany(Comentario))
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El nombre no puede estar vacío' },
        notNull: { msg: 'El nombre es obligatorio' }
      }
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: { msg: 'El correo debe tener formato válido' },
        notEmpty: { msg: 'El correo no puede estar vacío' },
        notNull: { msg: 'El correo es obligatorio' }
      }
    },
    cuerpo: {
      type: DataTypes.TEXT, // <-- CAMBIO: Ajustado a TEXT (en lugar de STRING) 
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El cuerpo no puede estar vacío' },
        notNull: { msg: 'El cuerpo es obligatorio' }
      }
    }
  }, {
    timestamps: false,
    tableName: 'COMENTARIO' // <-- CAMBIO: Ajustado a singular y mayúsculas 
  });
};