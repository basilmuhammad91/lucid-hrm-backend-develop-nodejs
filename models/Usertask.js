const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const Usertask = sequelize.define(
  "user_task",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey:true
    },
    task_id: {
      type: DataTypes.INTEGER,
      primaryKey:true
    },
  },
  {
    underscored: true,
  }
);

module.exports = Usertask;
