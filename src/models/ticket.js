"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Ticket extends Model {
    static associate(models) {
      Ticket.belongsTo(models.Supplier, {
        foreignKey: "supplierId",
        as: "supplier",
      });
      Ticket.belongsTo(models.Land, { foreignKey: "landId", as: "land" });
      Ticket.hasMany(models.TicketItem, {
        foreignKey: "ticketId",
        as: "items",
      });
    }
  }

  Ticket.init(
    {
      code: { type: DataTypes.STRING, allowNull: false, unique: true },
      date: { type: DataTypes.DATEONLY, allowNull: false },
      supplierId: { type: DataTypes.INTEGER, allowNull: false },
      landId: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      sequelize,
      modelName: "Ticket",
      tableName: "tickets",
    },
  );

  return Ticket;
};
