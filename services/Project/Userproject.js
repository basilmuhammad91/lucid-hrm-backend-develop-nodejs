const { where, Op } = require("sequelize");
const sequelize = require("../../config/db.config");
const UserProject= require('../../models/UserProject')


const Create = async (userProject,t) => {  
  try {
    const userproject = await UserProject.bulkCreate(
      userProject,{ transaction: t }); 
    if (!userproject ) {
      return false;
    }
    return  userproject;
} 
  catch (error) {

    throw new Error()
  }
};
const Update = async (assignee,id,status,t) => { 
    try {
      if(status==="Ongoing"){
      const alreadyExist=await UserProject.findAll({
        where:{[Op.and]:[{user_id:{[Op.notIn]:assignee}},{project_id:id}]}
      },
      )
    if(alreadyExist){
      for(let i of alreadyExist){
        await UserProject.update({
          status: "unbilled",
        },
        {
          where: {
            [Op.and]:[{user_id:i.dataValues.user_id},{project_id:i.dataValues.project_id}]
          },
        },{ transaction: t })
      }
    }
    for(let i of assignee){
        await UserProject.upsert({
          status: "Billed",
          user_id:i,
          project_id:id
        },{ transaction: t },
      )
      
    }
  
  }else{
    await UserProject.update({
      status: "unbilled",
    },
    {
      where: {
       project_id:id  
      }
    },{ transaction: t })
  }
    } catch (error) {
      console.log(error)

    }
};

module.exports = { Create,Update};
