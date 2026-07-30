const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MemberStatusApproval = sequelize.define('MemberStatusApproval', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  memberId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  memberName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  requestStatus: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Alive',
  },
  requestReason: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  requestedBy: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'App Admin',
  },
  approvalStatus: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Pending',
  },
  approvalReason: {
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
  tableName: 'MemberStatusApprovals',
});

module.exports = MemberStatusApproval;
