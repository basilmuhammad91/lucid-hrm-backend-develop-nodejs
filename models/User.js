const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");
const { hashPassword } = require("../utils/auth");

const User = sequelize.define(
  "users",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      // unique: true,
    },
    password: {
      type: DataTypes.CHAR(60),
    },
    phone_no: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company_id: {
      type: DataTypes.INTEGER,
    },
    address: {
      type: DataTypes.STRING,
    },
    city: {
      type: DataTypes.STRING,
    },
    alt_phone_number: {
      type: DataTypes.STRING,
    },
    marital_status: {
      type: DataTypes.STRING,
    },
    cnic: {
      type: DataTypes.STRING,
    },
    skills: {
      type: DataTypes.JSON,
    },
    dob: {
      field: "date_of_birth",
      type: DataTypes.DATE,
    }, 
    status:{

       type: DataTypes.STRING,
       allowNull:true,
       defaultValue:"Pending"
    },
    gender:{
       type: DataTypes.STRING,
    }
  },
  {
    underscored: true,
    hooks: {
      beforeCreate: hashPassword,
      beforeUpdate: hashPassword,
    },
  }
);

module.exports = User;
