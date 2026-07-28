const sequelize = require('./src/config/database');
(async () => {
  try {
    const [results] = await sequelize.query(`SELECT conname, pg_get_constraintdef(c.oid) AS definition FROM pg_constraint c JOIN pg_class t ON c.conrelid = t.oid WHERE t.relname = 'ProjectSettings';`);
    console.log("CONSTRAINTS:");
    console.log(results);
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
})();
