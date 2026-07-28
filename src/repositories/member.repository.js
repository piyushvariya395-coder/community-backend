const Member = require('../models/member.model');
const MemberCustomField = require('../models/memberCustomField.model');
const Field = require('../models/field.model');
const Business = require('../models/business.model');
const sequelize = require('../config/database');
const { Op } = require('sequelize');

class MemberRepository {
  async count() {
    return await Member.count();
  }

  async findByMobile(mobile) {
    return await Member.findOne({ where: { mobile } });
  }

  async findById(id) {
    return await Member.findByPk(id, {
      include: [{ 
        model: MemberCustomField, 
        as: 'customFields',
        include: [{ model: Field, as: 'field' }]
      }]
    });
  }

  async create(memberData, customFieldsData = [], subscriptionData = null, transactionData = null) {
    const transaction = await sequelize.transaction();
    try {
      const member = await Member.create(memberData, { transaction });

      if (customFieldsData.length > 0) {
        const customFieldRows = customFieldsData.map(cf => ({
          memberId: member.id,
          fieldId: cf.fieldId,
          value: typeof cf.value === 'object' ? JSON.stringify(cf.value) : String(cf.value)
        }));
        await MemberCustomField.bulkCreate(customFieldRows, { transaction });
      }

      if (subscriptionData) {
        const Subscription = require('../models/subscription.model');
        const TransactionModel = require('../models/transaction.model');

        const subscription = await Subscription.create({
          ...subscriptionData,
          memberId: member.id,
          createdBy: memberData.createdBy
        }, { transaction });

        if (transactionData) {
          await TransactionModel.create({
            ...transactionData,
            subscriptionId: subscription.id,
            createdBy: memberData.createdBy
          }, { transaction });
        }
      }

      await transaction.commit();
      return await this.findById(member.id);
    } catch (error) {
      console.error("Database Transaction Error in create:", error);
      try {
        await transaction.rollback();
      } catch (rollbackErr) {
        console.error("Rollback failed:", rollbackErr);
      }
      throw error;
    }
  }

  async update(id, memberData, customFieldsData = null) {
    const transaction = await sequelize.transaction();
    try {
      const member = await Member.findByPk(id, { transaction });
      if (!member) {
        await transaction.rollback();
        return null;
      }

      await member.update(memberData, { transaction });

      if (customFieldsData !== null) {
        // Delete old custom fields
        await MemberCustomField.destroy({ where: { memberId: id }, transaction });

        // Add new ones
        if (customFieldsData.length > 0) {
          const customFieldRows = customFieldsData.map(cf => ({
            memberId: id,
            fieldId: cf.fieldId,
            value: typeof cf.value === 'object' ? JSON.stringify(cf.value) : String(cf.value)
          }));
          await MemberCustomField.bulkCreate(customFieldRows, { transaction });
        }
      }

      await transaction.commit();
      return await this.findById(id);
    } catch (error) {
      console.error("Database Transaction Error in update:", error);
      try {
        await transaction.rollback();
      } catch (rollbackErr) {
        console.error("Rollback failed:", rollbackErr);
      }
      throw error;
    }
  }

  async delete(id) {
    const member = await Member.findByPk(id);
    if (!member) return null;
    await member.destroy();
    return true;
  }

  async findAllWithFilters({ whereClause, customFieldsFilter = null }) {
    // Fetch all matching members with standard fields
    const allMembers = await Member.findAll({
      where: whereClause,
      include: [
        { 
          model: MemberCustomField, 
          as: 'customFields',
          include: [{ model: Field, as: 'field' }]
        },
        {
          model: Business,
          as: 'businesses',
          attributes: ['id']
        },
        {
          model: Member,
          as: 'FamilyMembers',
          attributes: ['id']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    if (!customFieldsFilter || Object.keys(customFieldsFilter).length === 0) {
      return allMembers;
    }

    // Perform in-memory filter for custom fields
    const customFilterKeys = Object.keys(customFieldsFilter);
    return allMembers.filter(member => {
      return customFilterKeys.every(key => {
        const cf = member.customFields.find(c => c.field.name === key);
        if (!cf) return false;
        return cf.value.toLowerCase().includes(customFieldsFilter[key].toLowerCase());
      });
    });
  }

  async getCustomFieldSuggestions(fieldId) {
    return await MemberCustomField.findAll({
      attributes: ['value'],
      where: { fieldId },
      group: ['value']
    });
  }

  async getStandardFieldSuggestions(fieldName) {
    const distinctValues = await Member.findAll({
      attributes: [fieldName],
      group: [fieldName],
      where: {
        [fieldName]: {
          [Op.ne]: null,
          [Op.ne]: ''
        }
      }
    });
    return distinctValues.map(item => item[fieldName]).filter(Boolean);
  }
}

module.exports = new MemberRepository();
