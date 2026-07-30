const sequelize = require('../config/database');
const User = require('../models/user.model');
const Field = require('../models/field.model');
const FieldOption = require('../models/fieldOption.model');
const ProjectSetting = require('../models/projectSetting.model');
const Member = require('../models/member.model');
const MemberCustomField = require('../models/memberCustomField.model');
const Business = require('../models/business.model');
const BusinessCustomField = require('../models/businessCustomField.model');
const MembershipCategory = require('../models/membershipCategory.model');
const MemberType = require('../models/memberType.model');
const Subscription = require('../models/subscription.model');
const Transaction = require('../models/transaction.model');
const Role = require('../models/role.model');
const Tab = require('../models/tab.model');
const RolePermission = require('../models/rolePermission.model');
const MemberStatusApproval = require('../models/memberStatusApproval.model');
const Blog = require('../models/blog.model');
const Designation = require('../models/designation.model');
const BesanuTemplate = require('../models/besanuTemplate.model');
const Book = require('../models/book.model');
// Define associations here to avoid circular dependencies
Field.hasMany(FieldOption, { foreignKey: 'fieldId', as: 'options', onDelete: 'CASCADE' });
FieldOption.belongsTo(Field, { foreignKey: 'fieldId' });

Field.hasOne(ProjectSetting, { foreignKey: 'fieldId', as: 'projectSetting', onDelete: 'CASCADE' });
ProjectSetting.belongsTo(Field, { foreignKey: 'fieldId', as: 'field' });

Member.hasMany(MemberCustomField, { foreignKey: 'memberId', as: 'customFields', onDelete: 'CASCADE' });
MemberCustomField.belongsTo(Member, { foreignKey: 'memberId' });

Field.hasMany(MemberCustomField, { foreignKey: 'fieldId', onDelete: 'CASCADE' });
MemberCustomField.belongsTo(Field, { foreignKey: 'fieldId', as: 'field' });

// Member associations to Category and Type
Member.belongsTo(MembershipCategory, { foreignKey: 'membershipCategoryId', as: 'membershipCategory' });
Member.belongsTo(MemberType, { foreignKey: 'memberTypeId', as: 'memberType' });
Member.hasMany(MemberStatusApproval, { foreignKey: 'memberId', as: 'statusApprovals', onDelete: 'SET NULL' });
MemberStatusApproval.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });

// Subscription associations
Member.hasMany(Subscription, { foreignKey: 'memberId', as: 'subscriptions', onDelete: 'CASCADE' });
Subscription.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });
Subscription.belongsTo(MembershipCategory, { foreignKey: 'membershipCategoryId', as: 'membershipCategory' });
Subscription.belongsTo(MemberType, { foreignKey: 'memberTypeId', as: 'memberType' });

// Transaction associations
Subscription.hasMany(Transaction, { foreignKey: 'subscriptionId', as: 'transactions', onDelete: 'CASCADE' });
Transaction.belongsTo(Subscription, { foreignKey: 'subscriptionId', as: 'subscription' });

// Family Associations
Member.hasMany(Member, { as: 'FamilyMembers', foreignKey: 'familyHeadId', onDelete: 'CASCADE' });
Member.belongsTo(Member, { as: 'FamilyHead', foreignKey: 'familyHeadId' });

// Business Associations
Member.hasMany(Business, { foreignKey: 'memberId', as: 'businesses', onDelete: 'CASCADE' });
Business.belongsTo(Member, { foreignKey: 'memberId', as: 'member' });

Business.hasMany(BusinessCustomField, { foreignKey: 'businessId', as: 'customFields', onDelete: 'CASCADE' });
BusinessCustomField.belongsTo(Business, { foreignKey: 'businessId' });

Field.hasMany(BusinessCustomField, { foreignKey: 'fieldId', onDelete: 'CASCADE' });
BusinessCustomField.belongsTo(Field, { foreignKey: 'fieldId', as: 'businessField' });

// Role & Permission Associations
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });

Designation.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
Role.hasMany(Designation, { foreignKey: 'roleId', as: 'designations' });

Role.hasMany(RolePermission, { foreignKey: 'roleId', as: 'permissions', onDelete: 'CASCADE' });
RolePermission.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });

Tab.hasMany(RolePermission, { foreignKey: 'tabId', as: 'permissions', onDelete: 'CASCADE' });
RolePermission.belongsTo(Tab, { foreignKey: 'tabId', as: 'tab' });

const syncDatabase = async () => {
  try {
    // Alter true to sync the new models cleanly
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully');

    // Seed initial roles and tabs
    const initSeeder = require('../seeders/initSeeder');
    await initSeeder();

    // Create default admin if not exists
    const adminEmail = 'admin@community.com';
    const existingAdmin = await User.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        password: 'adminpassword123',
        roleId: 2, // Admin
        createdBy: 'system'
      });
      console.log('Default Admin user created successfully.');
    } else {
      console.log('Admin user already exists.');
    }
  } catch (error) {
    console.error('Error syncing database:', error);
  }
};

module.exports = syncDatabase;
