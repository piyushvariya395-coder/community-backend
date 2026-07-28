const sequelize = require('./src/config/database');
const User = require('./src/models/user.model');

(async () => {
  try {
    const users = await User.findAll({ order: [['createdAt', 'ASC']] });
    console.log('USERS:', users.length);
    if (users.length > 0) {
      console.log('First user roleId:', users[0].roleId);
      await users[0].update({ roleId: 1 });
      console.log('Updated first user to role 1.');
    }
  } catch(e) { console.error(e); } finally { process.exit(0); }
})();
