const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const EmployeeLeave = sequelize.define("employee_leave", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  leave_balance: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  total_leaves_taken: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  leaves_year: {
    type: DataTypes.STRING,
  },
});

module.exports = EmployeeLeave;
