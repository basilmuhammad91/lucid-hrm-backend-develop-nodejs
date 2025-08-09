const responses = require("../../constants/responses");
const taskService = require("../../services/Task/Task");
const errorResponses = require("../../constants/errorResponses");

const create = async (req, res, next) => {
  const { projectid } = req.query;
  try {
    const TaskInfo = req.body;
    const task = await taskService.create(TaskInfo, projectid);

    if (!task) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return res.send(
      responses.genericResponse(200, true, task, null, responses.TASK_SUCCESS)
    );
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};
const update = async (req, res, next) => {
  try {
    const Task_Info = req.body;
    const { id } = req.query;
    console.log(id, "baba");
    const task = await taskService.update(Task_Info, id);

    if (!task) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return res.send(
      responses.genericResponse(
        200,
        true,
        { Task_Info },
        null,
        responses.SUCCESS_UPDATE
      )
    );
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};
const getByrojectyId = async (req, res, next) => {
  try {
    const task = await taskService.getByProjectId(req.query);
    if (!task) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return res.send(responses.genericResponse(200, true, task, null));
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};
const getByTaskid = async (req, res, next) => {
  try {
    const { taskid } = req.query;

    const task = await taskService.getByTaskid(taskid);
    if (!task) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    res.send(responses.genericResponse(200, true, task, null));
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};
const count = async (req, res) => {
  try {
    const task = await taskService.count(req.query);
    if (!task) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: errorResponses.FAILURE,
        })
      );
    } else {
      res.send(responses.genericResponse(200, true, task, null));
    }
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};

const taskComments = async (req, res) => {
  const { id } = req.query;
  const responseCommen = await taskService.getTaskComments(id);
  if (!responseCommen) {
    res.send(
      responses.genericResponse(500, false, null, {
        message: errorResponses.FAILURE,
      })
    );
  } else {
    res.send(responses.genericResponse(200, true, responseCommen, null));
  }
};

module.exports = {
  create,
  update,
  getByrojectyId,
  getByTaskid,
  count,
  taskComments,
};
