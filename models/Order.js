const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('En attente', 'En cours', 'Completée', 'Annulée'),
    defaultValue: 'En attente'
  },
  shippingAddress: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true,
  tableName: 'orders'
});

// Une commande appartient à un utilisateur
User.hasMany(Order, { foreignKey: { name: 'userId', type: DataTypes.UUID }, onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: { name: 'userId', type: DataTypes.UUID } });

module.exports = Order;
