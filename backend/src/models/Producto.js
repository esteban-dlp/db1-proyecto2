const { DataTypes } = require('sequelize');
const sequelize = require('../db/sequelize');
const Categoria = require('./Categoria');

const Producto = sequelize.define('Producto', {
  id_producto:  { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre:       { type: DataTypes.STRING(150), allowNull: false },
  descripcion:  { type: DataTypes.TEXT },
  precio_venta: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  stock_actual: { type: DataTypes.INTEGER, defaultValue: 0 },
  stock_minimo: { type: DataTypes.INTEGER, defaultValue: 0 },
  id_categoria: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'producto', timestamps: false });

Producto.belongsTo(Categoria, { foreignKey: 'id_categoria', as: 'categoria' });

module.exports = Producto;
