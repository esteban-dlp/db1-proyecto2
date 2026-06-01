const { DataTypes } = require('sequelize');
const sequelize = require('../db/sequelize');

const Cliente = sequelize.define('Cliente', {
  id_cliente: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombres:    { type: DataTypes.STRING(100), allowNull: false },
  apellidos:  { type: DataTypes.STRING(100), allowNull: false },
  telefono:   { type: DataTypes.STRING(20) },
  correo:     { type: DataTypes.STRING(100) },
  nit:        { type: DataTypes.STRING(20), defaultValue: 'CF' },
}, { tableName: 'cliente', timestamps: false });

module.exports = Cliente;
