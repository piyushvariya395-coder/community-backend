require('dotenv').config();
const sequelize = require('./config/database');
const Role = require('./models/role.model');
const Tab = require('./models/tab.model');
const RolePermission = require('./models/rolePermission.model');

async function assignAllTabsToAllRoles() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');

    // Fetch all roles and tabs
    const roles = await Role.findAll();
    const tabs = await Tab.findAll();

    console.log(`Found ${roles.length} roles and ${tabs.length} tabs.`);

    if (roles.length === 0 || tabs.length === 0) {
      console.log('No roles or tabs found to process.');
      process.exit(0);
    }

    let permissionsAssigned = 0;

    // Loop through all roles
    for (const role of roles) {
      // Loop through all tabs
      for (const tab of tabs) {
        // Find or create permission
        const [permission, created] = await RolePermission.findOrCreate({
          where: { roleId: role.id, tabId: tab.id },
          defaults: {
            canView: true,
            canAdd: true,
            canEdit: true,
            canDelete: true,
            createdBy: 'SystemScript'
          }
        });

        // If it already existed, we still want to make sure all access is true
        if (!created) {
          await permission.update({
            canView: true,
            canAdd: true,
            canEdit: true,
            canDelete: true,
            updatedBy: 'SystemScript'
          });
        }
        permissionsAssigned++;
      }
    }

    console.log(`Successfully assigned/updated ${permissionsAssigned} Role-Tab permissions.`);
    console.log('All tabs have been assigned to all roles with full access.');
    process.exit(0);
  } catch (error) {
    console.error('Unable to connect to the database or assign permissions:', error);
    process.exit(1);
  }
}

assignAllTabsToAllRoles();
