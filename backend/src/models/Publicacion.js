// /src/models/Publicacion.js

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Publicacion', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false, // NOT NULL [cite: 43]
      validate: {
        notEmpty: true,
      },
    },
    cuerpo: {
      type: DataTypes.TEXT,
      allowNull: false, // NOT NULL [cite: 46]
      validate: {
        notEmpty: true,
      },
    },
    // 'usuarioId' (FK) será añadida por la asociación [cite: 48]
  }, {
    timestamps: false,
    tableName: 'PUBLICACION' // [cite: 39]
  });
};