const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Business = sequelize.define('Business', {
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
  businessId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
  businessName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('Job', 'Business'),
    allowNull: false,
    defaultValue: 'Business'
  },
  businessCategory: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  lineOfBusiness: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  contactPersonName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  businessDesignation: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  businessEmail: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  businessAddress: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  area: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  village: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  uploadVisitingBanners: {
    type: DataTypes.STRING, // URL or file path
    allowNull: true,
  },
  businessLogo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  businessCard: {
    type: DataTypes.JSON,
    allowNull: true,
  }
}, {
  timestamps: true,
});

module.exports = Business;
