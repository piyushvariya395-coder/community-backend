const businessRepository = require('../repositories/business.repository');
const memberRepository = require('../repositories/member.repository');
const { validateBusiness, validateGetBusinessesQuery } = require('../validators/business.validator');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

class BusinessService {
  async createBusiness(data, userId) {
    const validationResult = validateBusiness(data);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const member = await memberRepository.findById(data.memberId);
    if (!member) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }

    const count = await businessRepository.count();
    const businessId = `BUS${String(count + 1).padStart(4, '0')}`;

    const businessData = {
      memberId: data.memberId,
      businessId,
      type: data.type || 'Business',
      businessName: data.businessName,
      businessCategory: data.businessCategory || null,
      lineOfBusiness: data.lineOfBusiness || null,
      contactPersonName: data.contactPersonName || null,
      businessDesignation: data.businessDesignation || null,
      businessEmail: data.businessEmail || null,
      businessAddress: data.businessAddress || null,
      area: data.area || null,
      city: data.city || null,
      village: data.village || null,
      uploadVisitingBanners: typeof data.uploadVisitingBanners === 'object' ? JSON.stringify(data.uploadVisitingBanners) : (data.uploadVisitingBanners || null),
      businessLogo: data.businessLogo || null,
      businessCard: data.businessCard || null,
      createdBy: userId || 'system'
    };

    return await businessRepository.create(businessData, data.customFields || []);
  }

  async getBusinessesByMember(memberId) {
    const member = await memberRepository.findById(memberId);
    if (!member) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }
    return await businessRepository.findByMemberId(memberId);
  }

  async getBusinessById(id) {
    const business = await businessRepository.findById(id);
    if (!business) {
      const err = new Error('Business not found');
      err.statusCode = 404;
      throw err;
    }
    return business;
  }

  async updateBusiness(id, data, userId) {
    const validationResult = validateBusiness(data);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const business = await businessRepository.findById(id);
    if (!business) {
      const err = new Error('Business not found');
      err.statusCode = 404;
      throw err;
    }

    const businessData = {
      type: data.type || 'Business',
      businessName: data.businessName,
      businessCategory: data.businessCategory || null,
      lineOfBusiness: data.lineOfBusiness || null,
      contactPersonName: data.contactPersonName || null,
      businessDesignation: data.businessDesignation || null,
      businessEmail: data.businessEmail || null,
      businessAddress: data.businessAddress || null,
      area: data.area || null,
      city: data.city || null,
      village: data.village || null,
      uploadVisitingBanners: typeof data.uploadVisitingBanners === 'object' ? JSON.stringify(data.uploadVisitingBanners) : (data.uploadVisitingBanners || null),
      businessLogo: data.businessLogo || null,
      businessCard: data.businessCard || null,
      updatedBy: userId || 'system'
    };

    const updated = await businessRepository.update(id, businessData, data.customFields || null);
    if (!updated) {
      const err = new Error('Business not found');
      err.statusCode = 404;
      throw err;
    }
    return updated;
  }

  async deleteBusiness(id) {
    const deleted = await businessRepository.delete(id);
    if (!deleted) {
      const err = new Error('Business not found');
      err.statusCode = 404;
      throw err;
    }
    return true;
  }

  async getStandardFieldSuggestions(fieldName) {
    const allowedFields = ['businessCategory', 'lineOfBusiness', 'businessName'];
    if (!allowedFields.includes(fieldName)) {
      const err = new Error('Invalid field name');
      err.statusCode = 400;
      throw err;
    }
    return await businessRepository.getStandardFieldSuggestions(fieldName);
  }

  async getAllBusinesses(queryParams) {
    const validationResult = validateGetBusinessesQuery(queryParams);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const { search, page = 1, limit = 25, type, businessCategory, lineOfBusiness, businessEmail, city, village, area, ...customFilters } = queryParams;
    const offset = (page - 1) * limit;

    let whereClause = {};

    if (search) {
      const cleanSearch = search.trim();
      const sanitizedSearch = cleanSearch.replace(/'/g, "''");
      whereClause[Op.or] = [
        { businessName: { [Op.iLike]: `%${cleanSearch}%` } },
        { contactPersonName: { [Op.iLike]: `%${cleanSearch}%` } },
        { businessEmail: { [Op.iLike]: `%${cleanSearch}%` } },
        { businessId: { [Op.iLike]: `%${cleanSearch}%` } },
        { businessCategory: { [Op.iLike]: `%${cleanSearch}%` } },
        { lineOfBusiness: { [Op.iLike]: `%${cleanSearch}%` } },
        { businessAddress: { [Op.iLike]: `%${cleanSearch}%` } },
        { area: { [Op.iLike]: `%${cleanSearch}%` } },
        { city: { [Op.iLike]: `%${cleanSearch}%` } },
        { village: { [Op.iLike]: `%${cleanSearch}%` } },
        { '$member.firstName$': { [Op.iLike]: `%${cleanSearch}%` } },
        { '$member.lastName$': { [Op.iLike]: `%${cleanSearch}%` } },
        { '$member.mobile$': { [Op.iLike]: `%${cleanSearch}%` } },
        sequelize.literal(`CONCAT_WS(' ', "member"."firstName", "member"."lastName") ILIKE '%${sanitizedSearch}%'`)
      ];
    }

    if (type) whereClause.type = type;
    if (businessCategory) whereClause.businessCategory = businessCategory;
    if (lineOfBusiness) whereClause.lineOfBusiness = lineOfBusiness;
    if (businessEmail) whereClause.businessEmail = { [Op.iLike]: `%${businessEmail}%` };
    if (city) whereClause.city = { [Op.iLike]: `%${city}%` };
    if (village) whereClause.village = { [Op.iLike]: `%${village}%` };
    if (area) whereClause.area = { [Op.iLike]: `%${area}%` };

    const filteredBusinesses = await businessRepository.findAllWithFilters({
      whereClause,
      customFieldsFilter: customFilters
    });

    const totalItems = filteredBusinesses.length;
    const paginatedBusinesses = filteredBusinesses.slice(offset, offset + parseInt(limit));

    return {
      businesses: paginatedBusinesses,
      pagination: {
        total: totalItems,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalItems / limit)
      }
    };
  }

  async getFieldSuggestions(fieldId) {
    const distinctValues = await businessRepository.getCustomFieldSuggestions(fieldId);
    let suggestionsSet = new Set();
    
    distinctValues.forEach(item => {
      if (!item.value) return;
      try {
        const parsed = JSON.parse(item.value);
        if (Array.isArray(parsed)) {
          parsed.forEach(val => suggestionsSet.add(val));
        } else {
          suggestionsSet.add(parsed);
        }
      } catch (e) {
        suggestionsSet.add(item.value);
      }
    });

    return Array.from(suggestionsSet);
  }
}

module.exports = new BusinessService();
