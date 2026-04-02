"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Supplier extends Model {
    static associate(models) {
      Supplier.hasMany(models.Ticket, {
        foreignKey: "supplierId",
        as: "tickets",
      });
    }
  }

  Supplier.init(
    {
      code: { type: DataTypes.STRING, allowNull: false, unique: true },
      name: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: "Supplier",
      tableName: "suppliers",
    },
  );

  return Supplier;
};
