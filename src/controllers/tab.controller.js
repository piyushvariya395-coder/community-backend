const tabService = require('../services/tab.service');

class TabController {
  async createTab(req, res, next) {
    try {
      const tab = await tabService.createTab(req.body, req.user);
      res.status(201).json({
        success: true,
        message: 'Tab created successfully',
        data: tab
      });
    } catch (error) {
      next(error);
    }
  }

  async getTabs(req, res, next) {
    try {
      if (req.query.all === 'true') {
        const tabs = await tabService.getAllTabs();
        return res.status(200).json({
          success: true,
          message: 'Tabs fetched successfully',
          data: tabs
        });
      }

      const result = await tabService.getTabs(req.query);
      res.status(200).json({
        success: true,
        message: 'Tabs fetched successfully',
        data: result.data,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTab(req, res, next) {
    try {
      const tab = await tabService.updateTab(req.params.id, req.body, req.user);
      res.status(200).json({
        success: true,
        message: 'Tab updated successfully',
        data: tab
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteTab(req, res, next) {
    try {
      await tabService.deleteTab(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Tab deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyMenu(req, res, next) {
    try {
      const roleId = req.user.roleId;
      const menu = await tabService.getMyMenu(roleId);
      res.status(200).json({
        success: true,
        message: 'Menu fetched successfully',
        data: menu
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TabController();
