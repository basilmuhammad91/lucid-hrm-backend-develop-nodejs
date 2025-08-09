const projectRouter = require("express").Router();
const projectController = require("../../controllers/Project/Project");
const { verifyUser } = require("../../utils/auth");

projectRouter.post("/", projectController.create);
projectRouter.get("/:id", projectController.getbyId);
projectRouter.get("/", projectController.get);
projectRouter.put("/:id", projectController.update);
// projectRouter.delete("/",  projectController.Delete); logic not decided yet

module.exports = projectRouter;
