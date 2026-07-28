const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MemberCustomField = sequelize.define('MemberCustomField', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  memberId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Members',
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

module.exports = MemberCustomField;
