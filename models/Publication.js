const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Publication = sequelize.define('Publication', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  summary: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  content: {
    type: DataTypes.TEXT('long'),
    allowNull: false
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true
  },
  publishedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: true, // Gère automatiquement createdAt et updatedAt
  tableName: 'publications'
});

// Une publication appartient à un auteur (utilisateur)
User.hasMany(Publication, { foreignKey: { name: 'authorId', type: DataTypes.UUID }, onDelete: 'SET NULL' });
Publication.belongsTo(User, { foreignKey: { name: 'authorId', type: DataTypes.UUID }, as: 'author' });

module.exports = Publication;
