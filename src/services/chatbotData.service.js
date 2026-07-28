const Member = require('../models/member.model');
const Business = require('../models/business.model');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

class ChatbotDataService {
  async getAnalytics() {
    try {
      const totalMembers = await Member.count();
      const totalBusinesses = await Business.count();
      
      const maleMembers = await Member.count({ where: { gender: 'Male' } });
      const femaleMembers = await Member.count({ where: { gender: 'Female' } });

      const businesses = await Business.findAll({
        attributes: ['businessCategory', 'type'],
      });

      const categories = {};
      const types = {};

      businesses.forEach(b => {
        if (b.businessCategory) {
          categories[b.businessCategory] = (categories[b.businessCategory] || 0) + 1;
        }
        if (b.type) {
          types[b.type] = (types[b.type] || 0) + 1;
        }
      });

      return {
        totalMembers,
        totalBusinesses,
        demographics: {
          male: maleMembers,
          female: femaleMembers,
        },
        businessCategories: categories,
        businessTypes: types
      };
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return { error: 'Failed to fetch analytics' };
    }
  }

  async searchMembers(query) {
    try {
      const members = await Member.findAll({
        where: {
          [Op.or]: [
            { firstName: { [Op.iLike]: `%${query}%` } },
            { middleName: { [Op.iLike]: `%${query}%` } },
            { lastName: { [Op.iLike]: `%${query}%` } },
            { city: { [Op.iLike]: `%${query}%` } },
            { area: { [Op.iLike]: `%${query}%` } },
            sequelize.where(
              sequelize.fn('concat', sequelize.col('firstName'), ' ', sequelize.col('lastName')),
              { [Op.iLike]: `%${query}%` }
            ),
            sequelize.where(
              sequelize.fn('concat', sequelize.col('firstName'), ' ', sequelize.col('middleName'), ' ', sequelize.col('lastName')),
              { [Op.iLike]: `%${query}%` }
            )
          ]
        },
        limit: 20,
        attributes: ['firstName', 'middleName', 'lastName', 'city', 'area', 'gender'],
        include: [
          {
            model: Business,
            as: 'businesses',
            attributes: ['businessName', 'businessCategory', 'type', 'lineOfBusiness']
          },
          {
            model: Member,
            as: 'FamilyMembers',
            attributes: ['firstName', 'lastName', 'gender', 'familyRelation']
          },
          {
            model: Member,
            as: 'FamilyHead',
            attributes: ['firstName', 'lastName', 'gender']
          }
        ]
      });
      
      return members.map(m => {
        const nameParts = [m.firstName, m.middleName, m.lastName].filter(Boolean);
        return {
          fullName: nameParts.join(' '),
          firstName: m.firstName,
          middleName: m.middleName,
          lastName: m.lastName,
          city: m.city,
          area: m.area,
          gender: m.gender,
          businesses: m.businesses ? m.businesses.map(b => ({
            name: b.businessName,
            category: b.businessCategory,
            type: b.type,
            lineOfBusiness: b.lineOfBusiness
          })) : [],
          familyMembers: m.FamilyMembers ? m.FamilyMembers.map(f => `${f.firstName || ''} ${f.lastName || ''}`.trim() + (f.familyRelation ? ` (${f.familyRelation})` : '')) : [],
          familyHead: m.FamilyHead ? `${m.FamilyHead.firstName || ''} ${m.FamilyHead.lastName || ''}`.trim() : null
        };
      });
    } catch (error) {
      console.error('Error searching members:', error);
      return { error: 'Failed to search members' };
    }
  }

  async searchBusinesses(query) {
    try {
      const businesses = await Business.findAll({
        where: {
          [Op.or]: [
            { businessName: { [Op.iLike]: `%${query}%` } },
            { businessCategory: { [Op.iLike]: `%${query}%` } },
            { lineOfBusiness: { [Op.iLike]: `%${query}%` } }
          ]
        },
        limit: 10,
        attributes: ['businessName', 'businessCategory', 'type', 'lineOfBusiness'],
        include: [{
          model: Member,
          as: 'member',
          attributes: ['firstName', 'lastName']
        }]
      });
      
      return businesses.map(b => ({
        businessName: b.businessName,
        businessCategory: b.businessCategory,
        type: b.type,
        lineOfBusiness: b.lineOfBusiness,
        owner: b.member ? `${b.member.firstName || ''} ${b.member.lastName || ''}`.trim() : 'Unknown'
      }));
    } catch (error) {
      console.error('Error searching businesses:', error);
      return { error: 'Failed to search businesses' };
    }
  }

  async getConnectionSuggestions(criteria) {
    try {
      const businesses = await this.searchBusinesses(criteria);
      const members = await this.searchMembers(criteria);

      return {
        suggestedBusinesses: businesses,
        suggestedMembers: members,
        reason: `Matched based on criteria: ${criteria}`
      };
    } catch (error) {
      console.error('Error finding connection suggestions:', error);
      return { error: 'Failed to fetch suggestions' };
    }
  }
}

module.exports = new ChatbotDataService();
