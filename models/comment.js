const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");
const Task = require("../models/Task");

const Comment = sequelize.define("Comment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  task_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Task,
      key: "id",
    },
    onDelete: "CASCADE",
  },
  created_by: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  field: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  commentType: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: sequelize.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: sequelize.NOW,
  },
});

module.exports = Comment;
