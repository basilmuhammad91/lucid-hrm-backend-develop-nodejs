const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const LeaveRequests = sequelize.define("leave_request", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  start_date: {
    type: DataTypes.DATE,
  },
  end_date: {
    type: DataTypes.DATE,
  },
  status: {
    type: DataTypes.ENUM("pending", "approved", "rejected"),
    allowNull: false,
  },
  reason: {
    type: DataTypes.TEXT('long'),
    allowNull: false,
  },
});

module.exports = LeaveRequests;
