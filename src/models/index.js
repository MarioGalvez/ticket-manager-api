"use strict";
const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false,
  },
);

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.Supplier = require("./supplier")(sequelize, DataTypes);
db.Land = require("./land")(sequelize, DataTypes);
db.Product = require("./product")(sequelize, DataTypes);
db.Ticket = require("./ticket")(sequelize, DataTypes);
db.TicketItem = require("./ticketItem")(sequelize, DataTypes);

// Ejecutar asociaciones
Object.values(db).forEach((model) => {
  if (model.associate) model.associate(db);
});

module.exports = db;
