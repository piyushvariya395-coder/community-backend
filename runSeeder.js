const sequelize = require('./src/config/database');
const User = require('./src/models/user.model');
const initSeeder = require('./src/seeders/initSeeder');    
(async () => {
  try {
    // Force sync the specific tables to be safe
    // Actually, syncDatabase should have done this, but let's just make sure
    await sequelize.sync({ alter: true });

    console.log("Running seeder...");
    await initSeeder();

    console.log("Assigning roleId = 1 to the first user...");
    let firstUser = await User.findOne({ order: [['createdAt', 'ASC']] });
    if (!firstUser) {
      console.log("No users found. Creating default SuperAdmin user...");
      firstUser = await User.create({
        email: 'admin@community.com',
        password: 'adminpassword123',
        roleId: 1,
        createdBy: 'system'
      });
      console.log(`Successfully created SuperAdmin user: ${firstUser.email}`);
    } else {
      await firstUser.update({ roleId: 1 });
      console.log(`Successfully updated user ${firstUser.email} to Role 1.`);
    }

  } catch (err) {
    console.error("Error during manual seed script:", err);
  } finally {
    process.exit(0);
  }
})();
