const tabRepository = require('../repositories/tab.repository');
const RolePermission = require('../models/rolePermission.model');
const Tab = require('../models/tab.model');

class TabService {
  async createTab(data, user) {
    if (!data.name) throw new Error('Tab name is required');
    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };
    return await tabRepository.create(payload);
  }

  async getTabs(query) {
    const { page = 1, limit = 25 } = query;
    const offset = (page - 1) * limit;

    const { rows, count } = await tabRepository.findAndCountAll({
      order: [['displayOrder', 'ASC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    };
  }

  async getAllTabs() {
    return await tabRepository.findAll({ order: [['displayOrder', 'ASC']] });
  }

  async updateTab(id, data, user) {
    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };
    const tab = await tabRepository.update(id, payload);
    if (!tab) throw new Error('Tab not found');
    return tab;
  }

  async deleteTab(id) {
    const isDeleted = await tabRepository.delete(id);
    if (!isDeleted) throw new Error('Tab not found');
    return isDeleted;
  }

  async getMyMenu(roleId) {
    // SuperAdmin bypass or specific logic could go here.
    // Assuming SuperAdmin (id=1) sees everything, else filter by permissions
    if (roleId === 1) {
      return await tabRepository.findAll({ order: [['displayOrder', 'ASC']] });
    }

    const permissions = await RolePermission.findAll({
      where: { roleId, canView: true },
      include: [{ model: Tab, as: 'tab' }],
      order: [[{ model: Tab, as: 'tab' }, 'displayOrder', 'ASC']]
    });

    return permissions.map(p => p.tab).filter(Boolean);
  }
}

module.exports = new TabService();
