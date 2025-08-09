const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const UserRole = sequelize.define(
  "user_roles",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    role_id:{
      type: DataTypes.INTEGER,
      primaryKey:true,
      defaultValue:1
   }
  },
  {
    underscored: true,
  }
);

module.exports = UserRole;