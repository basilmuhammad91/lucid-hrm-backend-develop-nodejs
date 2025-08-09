const Task = require("../../models/Task");
const sequelize = require("../../config/db.config");
const UserTaskService = require("./Usertask");
const User = require("../../models/User");
const { Op } = require("sequelize");
const Comment = require("../../models/comment");

const create = async (taskInfo, project_id) => {
  const {
    user_id,
    task_title,
    status,
    task_description,
    Priority,
    Ticket_type,
    dev_Type,
    assignee,
    estimated_time,
  } = taskInfo;
  const t = await sequelize.transaction();
  try {
    const task = await Task.create(
      {
        task_title,
        project_id,
        task_description,
        Priority,
        status,
        Ticket_type,
        dev_Type,
        estimated_time,
      },
      { transaction: t }
    );
    if (!task) {
      return false;
    }

    if (assignee) {
      const userTask = { task_id: task.dataValues.id, user_id: assignee };
      await UserTaskService.create(userTask, t);
      const userData = await User.findOne({ where: { id: user_id } });
      const fullName =
        userData.dataValues.first_name + " " + userData.dataValues.last_name;
      await t.commit();
      await Task.findByPk(task.dataValues.id, {
        include: [
          {
            model: Comment,
            required: false,
          },
        ],
      });
      await Comment.create({
        user_id: user_id,
        task_id: task.dataValues.id,
        created_by: fullName,
        field: {},
        commentType: "created",
      });

      return task;
    }

    await t.commit();
    return task;
  } catch (error) {
    await t.rollback();
  }
};

const update = async (taskInfo, id) => {
  const {
    user_id,
    assignee,
    task_title,
    status,
    task_description,
    Priority,
    Ticket_type,
    dev_Type,
    estimated_time,
    actual_time,
  } = taskInfo;
  const t = await sequelize.transaction();

  try {
    const currentTask = await Task.findByPk(id);
    const task = await Task.update(
      {
        task_title,
        task_description,
        Priority,
        status,
        Ticket_type,
        dev_Type,
        estimated_time,
        actual_time,
      },
      {
        where: { id: id },
      },
      { transaction: t }
    );
    if (!task[0]) {
      return false;
    }

    const updatedFields = [];
    let isUpdated = [0];
    if (assignee) {
      const usertask = { user_id: assignee, id };
      isUpdated = await UserTaskService.update(usertask, t);
      await Task.findByPk(id, {
        include: [
          {
            model: Comment,
            required: false,
          },
        ],
      });
    }
    for (const [key, value] of Object.entries(taskInfo)) {
      const currentFieldValue = currentTask.get(key);
      if (value != currentFieldValue) {
        let valueToUpdate = value;
        if (key === "user_id" && isUpdated[1]) {
          let userData;
          userData = await User.findOne({
            where: { id: user_id },
          });
          valueToUpdate = `${userData.first_name} ${userData.last_name}`;
          updatedFields.push({
            field: key,
            previous: currentTask[key],
            updated: value,
          });
        }
        if (key === "assignee" && isUpdated[1]) {
          let userData;
          userData = await User.findOne({
            where: { id: assignee },
          });
          valueToUpdate = `${userData.first_name} ${userData.last_name}`;
          updatedFields.push({
            field: key,
            previous: currentTask[key],
            updated: value,
          });
        }
        if (key !== "assignee" && key !== "user_id")
          updatedFields.push({
            field: key,
            previous: currentTask[key],
            updated: value,
          });
      }
    }
    if (updatedFields.length) {
      const userData = await User.findOne({ where: { id: user_id } });
      const fullName =
        userData.dataValues.first_name + " " + userData.dataValues.last_name;
      const data2 = await Comment.create({
        user_id: user_id,
        task_id: id,
        created_by: fullName,
        field: updatedFields,
        commentType: "updated",
      });
    }
    await t.commit();
    return true;
  } catch (error) {
    console.log(error);
    await t.rollback();
  }
};
const getByProjectId = async (req) => {
  const {
    id,
    userid,
    search,
    filterpriority,
    filterstatus,
    filterdevtype,
    start_date,
    end_date,
  } = req;

  whereCondition = {};
  if (id) {
    whereCondition = {
      project_id: id,
    };
  }
  if (userid) {
    whereCondition = {
      "$users.id$": userid,
    };
  }
  if (search) {
    whereCondition = {
      ...whereCondition,
      [Op.or]: [
        {
          task_title: { [Op.like]: `%${search}%` },
        },
        {
          status: { [Op.like]: `%${search}%` },
        },
        {
          "$users.first_name$": { [Op.like]: `%${search}%` },
        },
        {
          "$users.last_name$": { [Op.like]: `%${search}%` },
        },
        sequelize.where(
          sequelize.fn(
            "concat",
            sequelize.col("users.first_name"),
            " ",
            sequelize.col("users.last_name")
          ),
          {
            [Op.like]: `%${search}%`,
          }
        ),
      ],
    };
  }
  if (filterpriority) {
    whereCondition = {
      ...whereCondition,
      priority: filterpriority,
    };
  }
  if (filterstatus) {
    whereCondition = {
      ...whereCondition,
      status: filterstatus,
    };
  }
  if (filterdevtype) {
    whereCondition = {
      ...whereCondition,
      dev_Type: filterdevtype,
    };
  }
  if (start_date && end_date) {
    whereCondition = {
      ...whereCondition,
      created_at: {
        [Op.between]: [start_date, end_date],
      },
    };
  }
  try {
    const task = await Task.findAll({
      where: whereCondition,
      include: [
        {
          model: User,
          attributes: ["id", "first_name", "last_name"],
          through: { attributes: [] },
        },
      ],
      order: [["created_at", "DESC"]],
    });
    if (!task) {
      return false;
    }
    return task;
  } catch (error) {
    console.log(error);
  }
};
const getByTaskid = async (id) => {
  try {
    const task = await Task.findOne({
      where: { id: id },
      include: [
        {
          model: User,
          attributes: ["id", "first_name", "last_name"],
          through: { attributes: [] },
        },
      ],
    });
    if (!task) {
      return false;
    }
    return task;
  } catch (error) {
    console.log(error);
  }
};
const count = async (query) => {
  const { id, userid } = query;
  let whereCondition = {};
  if (id) {
    whereCondition = { project_id: id };
  }
  if (userid) {
    whereCondition = { "$users.id$": userid };
  }
  try {
    const statuses = [
      "Todo",
      "Block",
      "Done",
      "Intesting",
      "Close",
      "Inprogress",
    ];
    const countPromises = statuses.map((status) =>
      Task.count({
        where: { ...whereCondition, status },
        include: [
          {
            model: User,
            attributes: ["id", "first_name", "last_name"],
            through: { attributes: [] },
          },
        ],
      })
    );
    const counts = await Promise.all(countPromises);
    const countEntries = Object.entries(counts);
    const count = countEntries.reduce((acc, [key, value]) => {
      acc.push({ key: statuses[key], value });
      return acc;
    }, []);

    const sum = await Task.count({
      where: { ...whereCondition },
      col: "status",
      include: [
        {
          model: User,
          attributes: ["id", "first_name", "last_name"],
          through: { attributes: [] },
        },
      ],
    });
    return { count, sum };
  } catch (error) {
    console.log(error);
  }
};

const getTaskComments = async (id) => {
  try {
    const commentData = await Comment.findAll({ where: { task_id: id } });
    console.log(commentData, "connet432");
    return commentData;
  } catch (error) {
    throw new Error();
  }
};

module.exports = {
  create,
  update,
  getByProjectId,
  getByTaskid,
  count,
  getTaskComments,
};
