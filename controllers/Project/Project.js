const responses = require("../../constants/responses");
const projectService = require("../../services/Project/Project");
const errorResponses = require("../../constants/errorResponses");

const create = async (req, res, next) => {
  try {
    const projectInfo = req.body;
    const project = await projectService.create(projectInfo);
    if (!project) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return await res.send(
      responses.genericResponse(
        200,
        true,
        project,
        null,
        responses.PROJECT_ADDED
      )
    );
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};
const getbyId = async (req, res, next) => {
  const { id } = req.params;
  try {
    const project = await projectService.getbyId(id);
    if (!project) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.USERS_NOT_FOUND,
        })
      );
      return;
    }
    res.send(responses.genericResponse(200, true, { project }, null));
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};
const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const projectInfo = req.body;
    const project = await projectService.update({ ...projectInfo, id: id });
    if (!project) {
      res.send(
        responses.genericResponse(500, false, null, errorResponses.FAILURE)
      );
      return;
    }
    res.send(
      responses.genericResponse(
        200,
        true,
        { projectInfo },
        null,
        responses.PROJECT_UPDATED
      )
    );
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};
const Delete = async (req, res, next) => {
  try {
    const { id } = req.query;
    const project = await projectService.deleteProject(id);
    if (!project) {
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
        { message: responses.SUCCESS_DELETE },
        null
      )
    );
  } catch (error) {
    return res.send(responses.genericResponse(500, false, null, error));
  }
};
const get = async (req, res, next) => {
  try {
    console.log(req.query)
    const project = await projectService.get(req.query);
    if (!project) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.USERS_NOT_FOUND,
        })
      );
      return;
    }
    res.send(responses.genericResponse(200, true, { project }, null));
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};
module.exports = {
  create,
  update,
  Delete,
  getbyId,
  get
};
