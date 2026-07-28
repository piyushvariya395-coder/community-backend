const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BusinessCustomField = sequelize.define('BusinessCustomField', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  businessId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Businesses',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  fieldId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Fields',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  value: {
    type: DataTypes.TEXT, // Store as text, parse JSON if array
    allowNull: true,
  }
}, {
  timestamps: true,
});

module.exports = BusinessCustomField;
