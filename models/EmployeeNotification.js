const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const EmployeeNotification = sequelize.define("employee_notification", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  notification: {
    type: DataTypes.JSON,
    allowNull: true,
  },
});

module.exports = EmployeeNotification;
