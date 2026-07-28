const { Sequelize } = require('sequelize');
require('dotenv').config();

const isCloudDb = process.env.DATABASE_URL?.includes('sslmode=require') ||
  process.env.DATABASE_URL?.includes('prisma.io') ||
  process.env.DATABASE_URL?.includes('neon.tech');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: isCloudDb ? {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  } : {}
});

module.exports = sequelize;
