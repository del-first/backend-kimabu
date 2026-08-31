const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Order = require('./Order');
const Product = require('./Product');

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false // Prix unitaire au moment de l'achat
  }
}, {
  timestamps: true,
  tableName: 'order_items'
});

// Une commande a plusieurs articles
Order.hasMany(OrderItem, { foreignKey: { name: 'orderId', type: DataTypes.UUID }, onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: { name: 'orderId', type: DataTypes.UUID } });

// Un article de commande est lié à un produit
Product.hasMany(OrderItem, { foreignKey: { name: 'productId', type: DataTypes.UUID }, onDelete: 'RESTRICT' });
OrderItem.belongsTo(Product, { foreignKey: { name: 'productId', type: DataTypes.UUID } });

module.exports = OrderItem;
