const Business = require('../models/business.model');
const BusinessCustomField = require('../models/businessCustomField.model');
const Field = require('../models/field.model');
const Member = require('../models/member.model');
const sequelize = require('../config/database');
const { Op } = require('sequelize');

class BusinessRepository {
  async count() {
    return await Business.count();
  }

  async findById(id) {
    return await Business.findByPk(id, {
      include: [
        { model: BusinessCustomField, as: 'customFields', include: [{ model: Field, as: 'businessField' }] },
        { model: Member, as: 'member', attributes: ['id', 'memberId', 'firstName', 'lastName', 'mobile', 'city'] }
      ]
    });
  }

  async findByMemberId(memberId) {
    return await Business.findAll({
      where: { memberId },
      include: [
        { model: BusinessCustomField, as: 'customFields', include: [{ model: Field, as: 'businessField' }] }
      ],
      order: [['createdAt', 'DESC']]
    });
  }

  async create(businessData, customFieldsData = []) {
    const transaction = await sequelize.transaction();
    try {
      const business = await Business.create(businessData, { transaction });

      if (customFieldsData.length > 0) {
        const customFieldRows = customFieldsData.map(cf => ({
          businessId: business.id,
          fieldId: cf.fieldId,
          value: Array.isArray(cf.value) ? JSON.stringify(cf.value) : cf.value
        }));
        await BusinessCustomField.bulkCreate(customFieldRows, { transaction });
      }

      await transaction.commit();
      return await this.findById(business.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async update(id, businessData, customFieldsData = null) {
    const transaction = await sequelize.transaction();
    try {
      const business = await Business.findByPk(id, { transaction });
      if (!business) {
        await transaction.rollback();
        return null;
      }

      await business.update(businessData, { transaction });

      if (customFieldsData !== null) {
        for (const cf of customFieldsData) {
          const existingCf = await BusinessCustomField.findOne({
            where: { businessId: id, fieldId: cf.fieldId },
            transaction
          });

          const cfValue = Array.isArray(cf.value) ? JSON.stringify(cf.value) : cf.value;

          if (existingCf) {
            await existingCf.update({ value: cfValue }, { transaction });
          } else {
            await BusinessCustomField.create({
              businessId: id,
              fieldId: cf.fieldId,
              value: cfValue
            }, { transaction });
          }
        }
      }

      await transaction.commit();
      return await this.findById(id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async delete(id) {
    const business = await Business.findByPk(id);
    if (!business) return null;
    await business.destroy();
    return true;
  }

  async findAllWithFilters({ whereClause, customFieldsFilter = null }) {
    const allBusinesses = await Business.findAll({
      where: whereClause,
      include: [
        { 
          model: BusinessCustomField, 
          as: 'customFields',
          include: [{ model: Field, as: 'businessField' }]
        },
        {
          model: Member,
          as: 'member',
          attributes: ['id', 'memberId', 'firstName', 'lastName', 'mobile', 'city']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    if (!customFieldsFilter || Object.keys(customFieldsFilter).length === 0) {
      return allBusinesses;
    }

    const customFilterKeys = Object.keys(customFieldsFilter);
    return allBusinesses.filter(business => {
      return customFilterKeys.every(key => {
        const cf = business.customFields.find(c => c.businessField && c.businessField.name === key);
        if (!cf) return false;
        return cf.value.toLowerCase().includes(customFieldsFilter[key].toLowerCase());
      });
    });
  }

  async getCustomFieldSuggestions(fieldId) {
    return await BusinessCustomField.findAll({
      attributes: ['value'],
      where: { fieldId },
      group: ['value']
    });
  }

  async getStandardFieldSuggestions(fieldName) {
    const distinctValues = await Business.findAll({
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

module.exports = new BusinessRepository();
