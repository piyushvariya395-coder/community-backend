const MemberStatusApproval = require('../models/memberStatusApproval.model');

class MemberStatusApprovalRepository {
  async create(data) {
    return await MemberStatusApproval.create(data);
  }

  async findAndCountAll(query = {}) {
    return await MemberStatusApproval.findAndCountAll(query);
  }

  async findById(id) {
    return await MemberStatusApproval.findByPk(id);
  }

  async update(id, data) {
    const record = await MemberStatusApproval.findByPk(id);
    if (!record) return null;
    return await record.update(data);
  }

  async delete(id) {
    const record = await MemberStatusApproval.findByPk(id);
    if (!record) return null;
    await record.destroy();
    return true;
  }
}

module.exports = new MemberStatusApprovalRepository();
