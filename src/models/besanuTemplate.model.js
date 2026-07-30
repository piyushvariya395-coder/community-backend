const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BesanuTemplate = sequelize.define('BesanuTemplate', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  templateName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  backgroundImage: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Active', 'Inactive'),
    defaultValue: 'Active',
    allowNull: false,
  },
  createdBy: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  updatedBy: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  timestamps: true,
  tableName: 'BesanuTemplates',
});

module.exports = BesanuTemplate;
