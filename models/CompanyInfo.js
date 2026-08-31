const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CompanyInfo = sequelize.define('CompanyInfo', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  yearsOfExperience: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  satisfiedClients: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  territoryCovered: {
    type: DataTypes.STRING, // par exemple "15+ Provinces"
    defaultValue: ""
  },
  address: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  phone: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  facebook: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  twitter: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  linkedin: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  instagram: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  tiktok: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  youtube: {
    type: DataTypes.STRING,
    defaultValue: ""
  },
  x: {
    type: DataTypes.STRING,
    defaultValue: ""
  }
}, {
  timestamps: true,
  tableName: 'company_info'
});

module.exports = CompanyInfo;
