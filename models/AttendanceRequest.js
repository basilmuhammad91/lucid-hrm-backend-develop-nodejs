const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const AttendanceRequest = sequelize.define(
  "attendance_request",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      unique: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      allowNull: false,
    },
    check_in_time: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
    check_out_time: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
    reason: {
      type: DataTypes.TEXT('long'),
      allowNull: false,
      unique: false,
    },
  },
  {
    underscored: true,
  }
);
module.exports = AttendanceRequest;
