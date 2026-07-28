const RolePermission = require('../models/rolePermission.model');
const Tab = require('../models/tab.model');

// Middleware to check permissions
// Usage: router.get('/', checkPermission('Members', 'canView'), controller.action);
const checkPermission = (tabName, action) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      
      // SuperAdmin bypass (assuming roleId 1 is SuperAdmin)
      if (user.roleId === 1) {
        return next();
      }

      const tab = await Tab.findOne({ where: { name: tabName } });
      if (!tab) {
        return res.status(404).json({ success: false, message: 'Module not found' });
      }

      const permission = await RolePermission.findOne({
        where: {
          roleId: user.roleId,
          tabId: tab.id
        }
      });

      if (!permission || !permission[action]) {
        return res.status(403).json({ 
          success: false, 
          message: `Forbidden: You do not have ${action.replace('can', '')} permission for ${tabName}` 
        });
      }

      next();
    } catch (error) {
      console.error('Permission middleware error:', error);
      res.status(500).json({ success: false, message: 'Server error checking permissions' });
    }
  };
};

module.exports = {
  checkPermission
};
