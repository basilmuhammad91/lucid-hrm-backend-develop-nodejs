const UserTask = require("../../models/Usertask");

const create = async (userTask, t) => {
  console.log(userTask, "usertask");
  try {
    const user_task = await UserTask.create(userTask, { transaction: t });
    if (!user_task) {
      return false;
    }
    return user_task;
  } catch (error) {
    throw new Error();
  }
};
const update = async (usertask, t) => {
  const { user_id, id } = usertask;
  try {
    const user_task = await UserTask.update(
      { user_id },
      { where: { task_id: id } },
      { transaction: t }
    );
    if (!user_task) {
      return false;
    }
    return user_task;
  } catch (error) {
    throw new Error();
  }
};

module.exports = { create, update };
