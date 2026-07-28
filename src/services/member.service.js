const memberRepository = require('../repositories/member.repository');
const ProjectSetting = require('../models/projectSetting.model');
const Field = require('../models/field.model');
const Member = require('../models/member.model');
const MemberCustomField = require('../models/memberCustomField.model');
const MembershipCategory = require('../models/membershipCategory.model');
const MemberType = require('../models/memberType.model');
const { validateMember, validateGetMembersQuery } = require('../validators/member.validator');
const { geocodeAddress } = require('../utils/geocoder');
const { Op } = require('sequelize');
const sequelize = require('../config/database');
const ExcelJS = require('exceljs');
const xlsx = require('xlsx');

class MemberService {
  async createMember(data, userId) {
    const validationResult = validateMember(data);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const { mobile } = data;
    const existing = await memberRepository.findByMobile(mobile);
    if (existing) {
      const err = new Error('Mobile number already exists');
      err.errors = ['Mobile number already exists'];
      throw err;
    }

    const count = await memberRepository.count();
    const memberId = `MEM-${String(count + 1).padStart(4, '0')}`;

    let { address, area, city, latitude, longitude } = data;
    if (latitude === undefined || longitude === undefined || latitude === null || longitude === null || latitude === '') {
      try {
        const geo = await geocodeAddress(address, area, city);
        latitude = geo.latitude;
        longitude = geo.longitude;
      } catch (err) {
        console.error('Geocoding failed during member creation', err);
      }
    }

    const memberData = {
      memberId,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      mobile: data.mobile,
      email: data.email || null,
      dob: data.dob || null,
      address,
      area,
      city,
      village: data.village || null,
      gender: data.gender,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      profileImage: data.profileImage,
      membershipCategoryId: data.membershipCategoryId || null,
      memberTypeId: data.memberTypeId || null,
      enrollmentDate: data.enrollmentDate || null,
      familyHeadId: data.familyHeadId || null,
      familyRelation: data.familyRelation || null,
      createdBy: userId || 'system'
    };

    let subscriptionData = null;
    let transactionData = null;

    if (data.membershipCategoryId && data.memberTypeId) {
      const category = await MembershipCategory.findByPk(data.membershipCategoryId);
      if (!category) {
        throw new Error('Membership Category not found');
      }

      let endDate = null;
      if (category.tenure > 0) {
        const enrollment = data.enrollmentDate ? new Date(data.enrollmentDate) : new Date();
        enrollment.setMonth(enrollment.getMonth() + category.tenure);
        endDate = enrollment.toISOString().split('T')[0];
      }

      subscriptionData = {
        membershipCategoryId: data.membershipCategoryId,
        memberTypeId: data.memberTypeId,
        startDate: data.enrollmentDate || new Date().toISOString().split('T')[0],
        endDate,
        status: 'Active'
      };

      if (data.amount !== undefined && data.amount > 0) {
        transactionData = {
          amount: parseFloat(data.amount),
          paymentMode: data.paymentMode || 'Cash',
          transactionId: data.transactionId || null,
          paymentDate: data.paymentDate || data.enrollmentDate || new Date().toISOString().split('T')[0],
          paymentStatus: 'Completed'
        };
      }
    }

    return await memberRepository.create(memberData, data.customFields || [], subscriptionData, transactionData);
  }

  async getMembers(queryParams) {
    const validationResult = validateGetMembersQuery(queryParams);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const { search, page = 1, limit = 25, age, gender, city, area, village, ...customFilters } = queryParams;
    const offset = (page - 1) * limit;

    let whereClause = {};

    if (search) {
      const cleanSearch = search.trim();
      const sanitizedSearch = cleanSearch.replace(/'/g, "''");
      const digitsOnly = cleanSearch.replace(/\D/g, '');

      const searchConditions = [
        { firstName: { [Op.iLike]: `%${cleanSearch}%` } },
        { middleName: { [Op.iLike]: `%${cleanSearch}%` } },
        { lastName: { [Op.iLike]: `%${cleanSearch}%` } },
        { email: { [Op.iLike]: `%${cleanSearch}%` } },
        { mobile: { [Op.iLike]: `%${cleanSearch}%` } },
        { memberId: { [Op.iLike]: `%${cleanSearch}%` } },
        sequelize.literal(`CONCAT_WS(' ', "Member"."firstName", "Member"."middleName", "Member"."lastName") ILIKE '%${sanitizedSearch}%'`),
        sequelize.literal(`CONCAT_WS(' ', "Member"."firstName", "Member"."lastName") ILIKE '%${sanitizedSearch}%'`)
      ];

      if (digitsOnly.length > 0) {
        searchConditions.push({ mobile: { [Op.iLike]: `%${digitsOnly}%` } });
      }

      // Multi-word search matching across name fields (e.g. "John Doe")
      const terms = cleanSearch.split(/\s+/).filter(Boolean);
      if (terms.length > 1) {
        const termConditions = terms.map(term => ({
          [Op.or]: [
            { firstName: { [Op.iLike]: `%${term}%` } },
            { middleName: { [Op.iLike]: `%${term}%` } },
            { lastName: { [Op.iLike]: `%${term}%` } }
          ]
        }));
        searchConditions.push({ [Op.and]: termConditions });
      }

      whereClause[Op.or] = searchConditions;
    }

    whereClause.familyHeadId = null; // Filter out family members

    if (gender) whereClause.gender = gender;
    if (city) whereClause.city = city;
    if (area) whereClause.area = area;
    if (village) whereClause.village = village;

    if (age) {
      const targetAge = parseInt(age, 10);
      if (!isNaN(targetAge)) {
        const today = new Date();
        const maxDob = new Date(today.getFullYear() - targetAge, today.getMonth(), today.getDate());
        const minDob = new Date(today.getFullYear() - targetAge - 1, today.getMonth(), today.getDate() + 1);
        
        whereClause.dob = {
          [Op.between]: [minDob.toISOString().split('T')[0], maxDob.toISOString().split('T')[0]]
        };
      }
    }

    const filteredMembers = await memberRepository.findAllWithFilters({
      whereClause,
      customFieldsFilter: customFilters
    });

    const totalItems = filteredMembers.length;
    const paginatedMembers = filteredMembers.slice(offset, offset + parseInt(limit));

    return {
      members: paginatedMembers,
      pagination: {
        total: totalItems,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalItems / limit)
      }
    };
  }

  async getMemberById(id) {
    const member = await memberRepository.findById(id);
    if (!member) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }
    return member;
  }

  async updateMember(id, data, userId) {
    const validationResult = validateMember(data);
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message);
      const err = new Error('Validation failed');
      err.errors = errors;
      throw err;
    }

    const member = await memberRepository.findById(id);
    if (!member) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }

    if (data.mobile && data.mobile !== member.mobile) {
      const existing = await memberRepository.findByMobile(data.mobile);
      if (existing) {
        const err = new Error('Mobile number already registered by another member');
        err.errors = ['Mobile number already registered by another member'];
        throw err;
      }
    }

    let { address, area, city, latitude, longitude } = data;
    if (latitude === undefined || longitude === undefined || latitude === null || longitude === null || latitude === '') {
      try {
        const geo = await geocodeAddress(address, area, city);
        latitude = geo.latitude;
        longitude = geo.longitude;
      } catch (err) {
        console.error('Geocoding failed during member update', err);
      }
    }

    const memberData = {
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      mobile: data.mobile,
      email: data.email || null,
      dob: data.dob || null,
      address,
      area,
      city,
      village: data.village || null,
      gender: data.gender,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      profileImage: data.profileImage,
      familyHeadId: data.familyHeadId || null,
      familyRelation: data.familyRelation || null,
      updatedBy: userId || 'system'
    };

    const updated = await memberRepository.update(id, memberData, data.customFields || null);
    if (!updated) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }
    return updated;
  }

  async deleteMember(id) {
    const deleted = await memberRepository.delete(id);
    if (!deleted) {
      const err = new Error('Member not found');
      err.statusCode = 404;
      throw err;
    }
    return true;
  }

  async getFamilyMembers(headId) {
    const familyMembers = await Member.findAll({
      where: { familyHeadId: headId },
      include: [
        { model: MemberCustomField, as: 'customFields', include: [{ model: Field, as: 'field' }] }
      ]
    });
    return familyMembers;
  }

  async getFieldSuggestions(fieldId) {
    const distinctValues = await memberRepository.getCustomFieldSuggestions(fieldId);
    const suggestionsSet = new Set();
    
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

  async getStandardFieldSuggestions(fieldName) {
    const allowedFields = ['firstName', 'lastName', 'city', 'area', 'village'];
    if (!allowedFields.includes(fieldName)) {
      const err = new Error('Invalid field name');
      err.statusCode = 400;
      throw err;
    }
    return await memberRepository.getStandardFieldSuggestions(fieldName);
  }

  async generateImportTemplate(res) {
    const standardFields = ['First Name', 'Middle Name', 'Last Name', 'Mobile', 'Email', 'DOB', 'Address', 'Area', 'City', 'Gender'];
    const settings = await ProjectSetting.findAll({
      include: [{ model: Field, as: 'field', include: ['options'] }]
    });

    const customFields = settings.map(s => s.field.label);
    const allHeaders = [...standardFields, ...customFields];

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Members Template');
    const optionsSheet = workbook.addWorksheet('OptionsData');
    optionsSheet.state = 'hidden';

    worksheet.addRow(allHeaders);
    worksheet.getRow(1).font = { bold: true };

    worksheet.getColumn(6).numFmt = 'yyyy-mm-dd';
    worksheet.getColumn(4).numFmt = '@';

    let optionsColIndex = 1;

    const distinctCities = await Member.findAll({
      attributes: ['city'],
      where: { city: { [Op.ne]: null, [Op.ne]: '' } },
      group: ['city']
    });
    const cityList = distinctCities.map(c => c.city).filter(Boolean);
    
    if (cityList.length > 0) {
       optionsSheet.getColumn(optionsColIndex).values = ['CityOptions', ...cityList];
       const cityColLetter = worksheet.getColumn(9).letter;
       const optsLetter = optionsSheet.getColumn(optionsColIndex).letter;
       
       for (let i = 2; i <= 1000; i++) {
         worksheet.getCell(`${cityColLetter}${i}`).dataValidation = {
           type: 'list',
           allowBlank: true,
           formulae: [`OptionsData!$${optsLetter}$2:$${optsLetter}$${cityList.length + 1}`]
         };
       }
       optionsColIndex++;
    }

    for (let i = 2; i <= 1000; i++) {
      worksheet.getCell(`J${i}`).dataValidation = {
        type: 'list',
        allowBlank: true,
        formulae: ['"Male,Female,Other"']
      };
    }

    for (let sIdx = 0; sIdx < settings.length; sIdx++) {
      const setting = settings[sIdx];
      const field = setting.field;
      let optionList = [];

      if (['dropdown', 'radio', 'multiselect'].includes(field.type)) {
        if (field.options && Array.isArray(field.options)) {
          optionList = field.options.map(opt => String(opt.label));
        }
      } else if (['text', 'tagging'].includes(field.type)) {
        const distinctValues = await MemberCustomField.findAll({
          attributes: ['value'],
          where: { fieldId: field.id },
          group: ['value']
        });
        
        const suggestionsSet = new Set();
        distinctValues.forEach(item => {
          if (!item.value) return;
          try {
            const parsed = JSON.parse(item.value);
            if (Array.isArray(parsed)) {
              parsed.forEach(val => suggestionsSet.add(String(val)));
            } else {
              suggestionsSet.add(String(parsed));
            }
          } catch (e) {
            suggestionsSet.add(String(item.value));
          }
        });
        optionList = Array.from(suggestionsSet).filter(Boolean);
      }

      if (optionList.length > 0) {
         optionsSheet.getColumn(optionsColIndex).values = [`Opt_${field.id.substring(0,8)}`, ...optionList];
         const colLetter = worksheet.getColumn(standardFields.length + sIdx + 1).letter;
         const optsLetter = optionsSheet.getColumn(optionsColIndex).letter;
         
         for (let i = 2; i <= 1000; i++) {
           worksheet.getCell(`${colLetter}${i}`).dataValidation = {
             type: 'list',
             allowBlank: true,
             formulae: [`OptionsData!$${optsLetter}$2:$${optsLetter}$${optionList.length + 1}`]
           };
         }
         optionsColIndex++;
      }
    }

    res.setHeader('Content-Disposition', 'attachment; filename="member_import_template.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    
    await workbook.xlsx.write(res);
    res.end();
  }

  async importMembers(fileBuffer, userId, res) {
    const wb = xlsx.read(fileBuffer, { type: 'buffer', cellDates: true });
    const wsName = wb.SheetNames[0];
    const ws = wb.Sheets[wsName];
    const data = xlsx.utils.sheet_to_json(ws, { defval: '', raw: false });

    if (data.length === 0) {
      const err = new Error('Excel file is empty');
      err.statusCode = 400;
      throw err;
    }

    const settings = await ProjectSetting.findAll({
      include: [{ model: Field, as: 'field' }]
    });

    const responseData = [];
    const membersToGeocode = [];

    for (const row of data) {
      const resultRow = { ...row };
      try {
        const firstName = row['First Name'] ? String(row['First Name']).trim() : '';
        const middleName = row['Middle Name'] ? String(row['Middle Name']).trim() : '';
        const lastName = row['Last Name'] ? String(row['Last Name']).trim() : '';
        const mobile = row['Mobile'] ? String(row['Mobile']).trim() : '';
        const email = row['Email'] ? String(row['Email']).trim() : '';
        let dob = row['DOB'] ? String(row['DOB']).trim() : '';
        const address = row['Address'] ? String(row['Address']).trim() : '';
        const area = row['Area'] ? String(row['Area']).trim() : '';
        const city = row['City'] ? String(row['City']).trim() : '';
        const gender = row['Gender'] ? String(row['Gender']).trim() : 'Male';

        if (!firstName || !lastName || !mobile) {
          throw new Error('First Name, Last Name, and Mobile are required');
        }

        if (dob) {
           const d = new Date(dob);
           if (!isNaN(d.getTime())) {
              dob = d.toISOString().split('T')[0];
           } else {
              dob = null;
           }
        } else {
           dob = null;
        }

        const existingMember = await memberRepository.findByMobile(mobile);
        if (existingMember) {
          throw new Error('Duplicate mobile number');
        }

        const count = await memberRepository.count();
        const memberId = `MEM-${String(count + 1).padStart(4, '0')}`;

        const newMember = await Member.create({
          memberId,
          firstName,
          middleName,
          lastName,
          mobile,
          email,
          dob,
          address,
          area,
          city,
          gender,
          createdBy: userId || 'system_import'
        });

        const customFieldEntries = [];
        for (const setting of settings) {
          const label = setting.field.label;
          let value = row[label];
          if (value !== undefined && value !== '') {
            value = String(value).trim();
            customFieldEntries.push({
              memberId: newMember.id,
              fieldId: setting.field.id,
              value: value
            });
          }
        }
        
        if (customFieldEntries.length > 0) {
          await MemberCustomField.bulkCreate(customFieldEntries);
        }

        resultRow['Status'] = 'Success';
        resultRow['Reason'] = '';
        membersToGeocode.push(newMember);
      } catch (err) {
        resultRow['Status'] = 'Failed';
        resultRow['Reason'] = err.message;
      }
      responseData.push(resultRow);
    }

    const outWorkbook = new ExcelJS.Workbook();
    const outWorksheet = outWorkbook.addWorksheet('Import Report');
    
    if (responseData.length > 0) {
      const headers = Object.keys(responseData[0]);
      outWorksheet.addRow(headers);
      outWorksheet.getRow(1).font = { bold: true };
      
      responseData.forEach(r => {
        const rowData = headers.map(h => r[h]);
        const addedRow = outWorksheet.addRow(rowData);
        if (r['Status'] === 'Failed') {
           addedRow.getCell(headers.indexOf('Status') + 1).font = { color: { argb: 'FFFF0000' } };
        } else {
           addedRow.getCell(headers.indexOf('Status') + 1).font = { color: { argb: 'FF008000' } };
        }
      });
    }

    res.setHeader('Content-Disposition', 'attachment; filename="member_import_report.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    
    await outWorkbook.xlsx.write(res);
    res.end();

    if (membersToGeocode.length > 0) {
      this.processBackgroundGeocoding(membersToGeocode);
    }
  }

  async processBackgroundGeocoding(membersToGeocode) {
    for (const member of membersToGeocode) {
      try {
        const { latitude, longitude } = await geocodeAddress(member.address, member.area, member.city);
        if (latitude && longitude) {
          await Member.update(
            { latitude, longitude },
            { where: { id: member.id } }
          );
        }
      } catch (err) {
        console.error('Background geocoding failed for member', member.id, err);
      }
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }
}

module.exports = new MemberService();
