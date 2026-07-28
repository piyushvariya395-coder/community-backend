const sequelize = require('./src/config/database');
(async () => {
  try {
    await sequelize.query('ALTER TABLE "ProjectSettings" DROP CONSTRAINT "ProjectSettings_fieldId_key";');
    console.log('Successfully dropped old unique constraint.');
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
})();
