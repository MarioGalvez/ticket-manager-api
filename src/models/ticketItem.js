"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TicketItem extends Model {
    static associate(models) {
      TicketItem.belongsTo(models.Ticket, {
        foreignKey: "ticketId",
        as: "ticket",
      });
      TicketItem.belongsTo(models.Product, {
        foreignKey: "productId",
        as: "product",
      });
    }
  }

  TicketItem.init(
    {
      ticketId: { type: DataTypes.INTEGER, allowNull: false },
      productId: { type: DataTypes.INTEGER, allowNull: false },
      total_qty: { type: DataTypes.INTEGER, allowNull: false },
      price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    {
      sequelize,
      modelName: "TicketItem",
      tableName: "ticket_items",
    },
  );

  return TicketItem;
};
