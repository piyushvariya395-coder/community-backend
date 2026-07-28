const roleRepository = require('../repositories/role.repository');
const RolePermission = require('../models/rolePermission.model');
const Tab = require('../models/tab.model');

class RoleService {
  async createRole(data, user) {
    if (!data.name) throw new Error('Role name is required');
    const payload = {
      ...data,
      createdBy: user ? user.id : 'system',
    };
    return await roleRepository.create(payload);
  }

  async getRoles(query) {
    const { page = 1, limit = 25 } = query;
    const offset = (page - 1) * limit;

    const { rows, count } = await roleRepository.findAndCountAll({
      order: [['createdAt', 'ASC']],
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
  
  async getAllRoles() {
    return await roleRepository.findAll({ order: [['id', 'ASC']] });
  }

  async updateRole(id, data, user) {
    const payload = {
      ...data,
      updatedBy: user ? user.id : 'system',
    };
    const role = await roleRepository.update(id, payload);
    if (!role) throw new Error('Role not found');
    return role;
  }

  async deleteRole(id) {
    const isDeleted = await roleRepository.delete(id);
    if (!isDeleted) throw new Error('Role not found');
    return isDeleted;
  }

  async getRolePermissions(roleId) {
    return await RolePermission.findAll({
      where: { roleId },
      include: [{ model: Tab, as: 'tab' }]
    });
  }

  async updateRolePermissions(roleId, permissions, user) {
    // permissions is an array of objects: { tabId, canView, canAdd, canEdit, canDelete }
    const role = await roleRepository.findById(roleId);
    if (!role) throw new Error('Role not found');

    const updatedBy = user ? user.id : 'system';

    // Transaction to update permissions
    const sequelize = require('../config/database');
    const transaction = await sequelize.transaction();

    try {
      // For simplicity, we could destroy existing and recreate, or upsert.
      // Upsert is safer to retain IDs, but destroy+create is easier.
      // Let's do an upsert approach for each
      for (const perm of permissions) {
        const [rolePerm, created] = await RolePermission.findOrCreate({
          where: { roleId, tabId: perm.tabId },
          defaults: {
            ...perm,
            createdBy: updatedBy
          },
          transaction
        });

        if (!created) {
          await rolePerm.update({
            canView: perm.canView,
            canAdd: perm.canAdd,
            canEdit: perm.canEdit,
            canDelete: perm.canDelete,
            updatedBy
          }, { transaction });
        }
      }

      await transaction.commit();
      return await this.getRolePermissions(roleId);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = new RoleService();
