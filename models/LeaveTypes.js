const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const LeaveType = sequelize.define("leave_type", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  leave_type_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  max_days_per_year: {
    type: DataTypes.INTEGER,
  },
});

module.exports = LeaveType;
