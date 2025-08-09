const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const Role = sequelize.define(
  "roles",
  {
     id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    role_name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue:"employee"
    },
  },
  {
    underscored: true,
  }
);

module.exports = Role;