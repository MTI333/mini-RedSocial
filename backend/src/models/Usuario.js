// /src/models/Usuario.js

const { DataTypes } = require('sequelize');

// Exportamos una función que define el modelo
module.exports = (sequelize) => {
  return sequelize.define('Usuario', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false, // NOT NULL [cite: 36]
      validate: {
        notEmpty: true, // No vacío [cite: 69]
      },
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false, // NOT NULL [cite: 37]
      unique: true, // UNIQUE [cite: 37, 66]
      validate: {
        isEmail: true, // formato email [cite: 37, 66]
        notEmpty: true,
      },
    },
    ciudad: {
      type: DataTypes.STRING,
      allowNull: false, // NOT NULL [cite: 34]
      validate: {
        notEmpty: true, // No vacío [cite: 69]
      },
    },
  }, {
    timestamps: false,
    tableName: 'USUARIO' // [cite: 35]
  });
};