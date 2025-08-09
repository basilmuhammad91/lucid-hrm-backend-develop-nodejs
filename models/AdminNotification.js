const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const AdminNotification = sequelize.define("admin_notification", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  message: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM("read", "unread"),
    allowNull: false,
  },
});

module.exports = AdminNotification;
