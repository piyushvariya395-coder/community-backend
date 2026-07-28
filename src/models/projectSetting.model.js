const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProjectSetting = sequelize.define('ProjectSetting', {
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
  entityType: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Member'
  },
  isCompulsory: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isEditable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  isSuggestionNeeded: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isFilterable: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  sectionName: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'Custom Details',
  },
  displayOrder: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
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
  indexes: [
    {
      unique: true,
      fields: ['fieldId', 'entityType']
    }
  ]
});

module.exports = ProjectSetting;
