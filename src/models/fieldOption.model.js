const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const FieldOption = sequelize.define('FieldOption', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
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
  label: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  value: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sortOrder: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  }
}, {
  timestamps: true,
});

module.exports = FieldOption;
