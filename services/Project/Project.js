const sequelize = require("../../config/db.config");
const { Op } = require("sequelize");
const Project = require("../../models/Project");
const Users = require("../../models/User");
const projectserivce = require("../../services/Project/Userproject");
const UserProject = require("../../models/UserProject");

const create = async (projectInfo) => {
  const {
    project_name,
    project_description,
    status,
    end_date,
    assigne,
    start_date,
  } = projectInfo;
  const t = await sequelize.transaction();
  try {
    const project = await Project.create(
      {
        project_name: project_name,
        project_description: project_description,
        end_date: end_date,
        status: status,
        start_date,
      },
      { transaction: t },

    );
    if (!project) {
      return false;
    }
    if (assigne) {
      const userProject = assigne.map((_assigne) => {
        return { project_id: project.dataValues.id, user_id: _assigne };
      });
      await projectserivce.Create(userProject, t);
      await t.commit();
      return project;
    }
    await t.commit();
    return project;
  } catch (error) {
    await t.rollback();
  }
};
const getbyId = async (id) => {
  try {
    const projects = await Project.findOne({
      where: { id: id },
      include: [
        {
          model: Users,
          attributes: ["id", "first_name", "last_name", "email"],
          as: "users",
          through: {
            where: { status: "Billed" },
            attributes: []
          },
        },
      ],
    });
    if (!projects) {
      return false;
    }
    return projects;
  } catch (error) {
    console.error(error);
  }
};
const update = async (projectInfo) => {
  const {
    project_name,
    project_description,
    assigne,
    status,
    end_date,
    id,
    start_date,
  } = projectInfo;
  const t = await sequelize.transaction();
  try {
    const project = await Project.update(
      {
        project_name: project_name,
        project_description: project_description,
        end_date: end_date,
        status: status,
        start_date,
      },
      {
        where: {
          id: id,
        },
      },
      { transaction: t }
    );
    if (!project[0]) {
      return false;
    }
    await projectserivce.Update(assigne, id, status, t);
    await t.commit();
    return true;
  } catch (error) {
    console.log(error);
    await t.rollback();
  }
};
const deleteProject = async (id) => {
  try {
    const project = await Project.destroy({ where: { id: id } });
    if (!project) {
      return false;
    }
    return true;
  } catch (error) {
    return false;
  }
};
const get = async (data) => {
  const { end_date, start_date, search, filter,id } = data;
  let whereCondition = {};
  if (id) {
    whereCondition={
      '$users.id$': id
    }
  }
  if (filter) {
    whereCondition = { ...whereCondition, status: filter };
  }
  if (search) {
    whereCondition = {
      ...whereCondition,
      [Op.or]: [
        {
          project_name: { [Op.like]: `%${search}%` },
        },
        {
          status: { [Op.like]: `%${search}%` },
        },
        {
          '$users.first_name$': { [Op.like]: `%${search}%` },
        },
        {
          '$users.last_name$': { [Op.like]: `%${search}%` },
        },
        sequelize.where(sequelize.fn('concat', sequelize.col('users.first_name'), ' ', sequelize.col('users.last_name')), {
          [Op.like]: `%${search}%`
        }),
      ],
    };
  }
  if (start_date && end_date) {
    whereCondition = {
      ...whereCondition,
      start_date: {
        [Op.gte]: start_date,
      },
      end_date: {
        [Op.lte]: end_date
      }
    };
  }
  try {
    const projects = await Project.findAll({
      where: whereCondition,
      order: [
        ["id", 'DESC'],
      ],
      include: [
        {
          model: Users,
          through: {
            attributes: [],
            where: {
              status: "Billed"
            }
          },
          attributes: ["id", "first_name", "last_name", "email"],
        },
      ],
    });
    if (!projects) {
      return false;
    }

    return projects;
  } catch (error) {
    console.error(error);
  }
};
module.exports = { create, update, deleteProject, get, getbyId, };
