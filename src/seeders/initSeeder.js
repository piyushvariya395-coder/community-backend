const Role = require('../models/role.model');
const Tab = require('../models/tab.model');
const RolePermission = require('../models/rolePermission.model');

const seedData = async () => {
  try {
    // 1. Create Default Roles
    const roles = [
      { id: 1, name: 'SuperAdmin', description: 'Has full system access' },
      { id: 2, name: 'Admin', description: 'Has administrative access' },
      { id: 3, name: 'User', description: 'Standard user access' },
    ];

    for (const role of roles) {
      await Role.findOrCreate({
        where: { id: role.id },
        defaults: role
      });
    }

    // 2. Create Tabs based on current frontend routes
    const tabs = [
      { id: 1, name: 'Dashboard', path: '/admin/dashboard', iconName: 'MdDashboard', displayOrder: 1 },
      { id: 2, name: 'Members', path: '/admin/members', iconName: 'MdPeople', displayOrder: 2 },
      { id: 3, name: 'Business Directory', path: '/admin/business-directory', iconName: 'MdBusiness', displayOrder: 3 },
      { id: 4, name: 'Project Settings', path: '/admin/project-settings', iconName: 'MdSettings', displayOrder: 5 },
      { id: 5, name: 'Master', path: null, iconName: 'MdLayers', displayOrder: 4 },
    ];

    for (const tab of tabs) {
      await Tab.findOrCreate({
        where: { id: tab.id },
        defaults: tab
      });
    }

    // Master Sub-tabs
    const subTabs = [
      { id: 6, name: 'Field Master', path: '/admin/fields', parentId: 5, displayOrder: 1 },
      { id: 7, name: 'Membership Categories', path: '/admin/membership-categories', parentId: 5, displayOrder: 2 },
      { id: 8, name: 'Member Types', path: '/admin/member-types', parentId: 5, displayOrder: 3 },
      { id: 9, name: 'Roles', path: '/admin/roles', parentId: 5, displayOrder: 4 }, // new tab for role management
      { id: 10, name: 'Member Status Approval', path: '/admin/member-status-approvals', parentId: 5, displayOrder: 5 },
      { id: 11, name: 'Blog', path: '/admin/blogs', parentId: 5, displayOrder: 6 },
      { id: 12, name: 'User', path: '/admin/users', parentId: 5, displayOrder: 7 },
      { id: 13, name: 'Designation', path: '/admin/designations', parentId: 5, displayOrder: 8 },
      { id: 14, name: 'Besanu Template', path: '/admin/besanu-templates', parentId: 5, displayOrder: 9 },
      { id: 15, name: 'Book', path: '/admin/books', parentId: 5, displayOrder: 10 },
    ];

    for (const tab of subTabs) {
      await Tab.findOrCreate({
        where: { id: tab.id },
        defaults: tab
      });
    }

    // 3. Assign Permissions (SuperAdmin gets everything)
    const allTabs = [...tabs, ...subTabs];
    for (const tab of allTabs) {
      await RolePermission.findOrCreate({
        where: { roleId: 1, tabId: tab.id },
        defaults: {
          roleId: 1,
          tabId: tab.id,
          canView: true,
          canAdd: true,
          canEdit: true,
          canDelete: true,
        }
      });
    }

    console.log('Seeding completed successfully.');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

module.exports = seedData;
