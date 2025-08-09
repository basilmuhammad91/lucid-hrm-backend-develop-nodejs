const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const Task = sequelize.define(
  "tasks",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    task_title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    task_description: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
    unit: {
      type: DataTypes.STRING,
      defaultValue: "day",
    },
    Priority: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "Todo",
    },
    Ticket_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dev_Type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    actual_time: {
      type: DataTypes.INTEGER,
    },
    estimated_time: {
      type: DataTypes.INTEGER,
    },
  },
  {
    underscored: true,
  }
);

module.exports = Task;
