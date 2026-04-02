("use strict");
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Land extends Model {
    static associate(models) {
      Land.hasMany(models.Ticket, { foreignKey: "landId", as: "tickets" });
    }
  }

  Land.init(
    {
      code: { type: DataTypes.STRING, allowNull: false, unique: true },
      name: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: "Land",
      tableName: "lands",
    },
  );

  return Land;
};
