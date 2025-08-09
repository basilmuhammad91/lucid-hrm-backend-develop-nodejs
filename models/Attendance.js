const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const Attendance = sequelize.define(
  "attendance",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    activity_date: {
      type: DataTypes.DATE,
      allowNull: false,
      unique: false,
    },
    activity_type: {
      type: DataTypes.ENUM("check_in", "check_out"),
      allowNull: false,
    },
    activity_time: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
  },
  {
    underscored: true,
  }
);
module.exports = Attendance;
