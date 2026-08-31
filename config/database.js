const { Sequelize } = require('sequelize');
require('dotenv').config();

// Aiven MySQL database configuration
const sequelize = new Sequelize(
  process.env.DB_NAME || 'defaultdb',
  process.env.DB_USER || 'avnadmin',
  process.env.DB_PASSWORD || 'AVNS_jPOLeo9uK35X3SBN3tL',
  {
    host: process.env.DB_HOST || 'mysql-27853a69-kimabu-portal-65a8.k.aivencloud.com',
    port: process.env.DB_PORT || 18670,
    dialect: 'mysql',
    logging: false, // Passer à true pour voir les requêtes SQL
  }
);

/* // Local MySQL database configuration
  const sequelize = new Sequelize(
  process.env.DB_NAME || 'kimabu_portal',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false, // Passer à true pour voir les requêtes SQL
  }
); */

module.exports = sequelize;
