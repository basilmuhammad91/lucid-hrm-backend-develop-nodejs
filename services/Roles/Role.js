const sequelize = require("../../config/db.config");
const Role = require("../../models/Role");
const userService = require("./UserRole");

const Create = async (roleInfo) => {
  try {
    const roles = await Role.create({
      roleInfo,
    });
    if (!roles) {
      return false;
    }
    return roles;
  } catch (error) {
    throw new Error();
  }
};
const Get = async () => {
  try {
    const user = await Role.findAll({
      attributes: ["id", "role_name"],
    });
    if (!user) {
      return false;
    }
    return user;
  } catch (error) {
    console.error(error);
  }
};
const GetByid = async (id) => {
  try {
    const user = await Role.findOne({
      where: { id: id },
      attributes: ["id", "role_name"],
    });
    if (!user) {
      return false;
    }
    return user;
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  Create,
  Get,
  GetByid,
};
