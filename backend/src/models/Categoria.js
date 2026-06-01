const { DataTypes } = require('sequelize');
const sequelize = require('../db/sequelize');

const Categoria = sequelize.define('Categoria', {
  id_categoria: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre:       { type: DataTypes.STRING(100), allowNull: false },
  descripcion:  { type: DataTypes.TEXT },
}, { tableName: 'categoria', timestamps: false });

module.exports = Categoria;
