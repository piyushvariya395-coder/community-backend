const roleService = require('../services/role.service');

class RoleController {
  async createRole(req, res, next) {
    try {
      const role = await roleService.createRole(req.body, req.user);
      res.status(201).json({
        success: true,
        message: 'Role created successfully',
        data: role
      });
    } catch (error) {
      next(error);
    }
  }

  async getRoles(req, res, next) {
    try {
      if (req.query.all === 'true') {
        const roles = await roleService.getAllRoles();
        return res.status(200).json({
          success: true,
          message: 'Roles fetched successfully',
          data: roles
        });
      }

      const result = await roleService.getRoles(req.query);
      res.status(200).json({
        success: true,
        message: 'Roles fetched successfully',
        data: result.data,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRole(req, res, next) {
    try {
      const role = await roleService.updateRole(req.params.id, req.body, req.user);
      res.status(200).json({
        success: true,
        message: 'Role updated successfully',
        data: role
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteRole(req, res, next) {
    try {
      await roleService.deleteRole(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Role deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async getRolePermissions(req, res, next) {
    try {
      const permissions = await roleService.getRolePermissions(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Role permissions fetched successfully',
        data: permissions
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRolePermissions(req, res, next) {
    try {
      const permissions = await roleService.updateRolePermissions(req.params.id, req.body.permissions, req.user);
      res.status(200).json({
        success: true,
        message: 'Role permissions updated successfully',
        data: permissions
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RoleController();
