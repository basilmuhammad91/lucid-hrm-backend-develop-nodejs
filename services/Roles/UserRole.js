const sequelize = require("../../config/db.config");
const UserRole=require('../../models/UserRole')
const Role=require('../../models/Role')

const Create = async (roleInfo,t) => { 
  const {role_id,user_id}=roleInfo
  try {
    const roles=await UserRole.create({
      role_id,
      user_id
    },{transaction:t})
  return  roles;
} 
catch (error) {
  throw new Error()
}
};
const Update = async (roleInfo,t) => { 
  const {role_id,id}=roleInfo
  try {
    const roles=await UserRole.update({
      role_id,
    },{
      where:{
        user_id:id
      }
    },{transaction:t})
  return  roles;
} 
catch (error) {
  throw new Error()
}
};

module.exports = { Create,Update};