const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const UserProject = sequelize.define(
  "user_projects",
  {
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue:"Billed"
    },
  },
  {
    underscored: true,
  }
);

module.exports = UserProject;
