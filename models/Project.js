const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const Project = sequelize.define(
  "projects",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    project_name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: false,
    },
    project_description: {
      type: DataTypes.TEXT('long'),
      allowNull: false,
      unique: false,
    },
    end_date:{
      type:DataTypes.DATE,
    },
    start_date:{
      type:DataTypes.DATE,
    },
    status:{
      type:DataTypes.STRING,
      allowNull: false,
      unique: false,
      defaultValue:"ongoing"
    }

  },
  {
    underscored: true,
  }
);

module.exports = Project;
