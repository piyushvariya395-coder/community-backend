const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Field = sequelize.define('Field', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  label: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('dropdown', 'radio', 'checkbox', 'text', 'textarea', 'richtext', 'email', 'number', 'mobile', 'multiselect', 'tagging', 'date', 'camera', 'radiobutton', 'file', 'datetime'),
    allowNull: false,
  },
  entityType: {
    type: DataTypes.ENUM('Member', 'Business', 'FamilyMember'),
    allowNull: false,
    defaultValue: 'Member',
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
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
});

module.exports = Field;
