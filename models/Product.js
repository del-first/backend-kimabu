const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Category = require('./Category');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  inStock: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  pricingTiers: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: []
  },
  unit: {
    type: DataTypes.STRING,
    allowNull: true
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true,
  tableName: 'products'
});

// Definition de la relation (Un produit appartient à une catégorie)
Category.hasMany(Product, { foreignKey: { name: 'categoryId', type: DataTypes.UUID }, onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: { name: 'categoryId', type: DataTypes.UUID } });

module.exports = Product;
