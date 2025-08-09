const taskRouter = require("express").Router();
const taskController = require("../../controllers/Task/Task");
const { verifyUser } = require("../../utils/auth");
taskRouter.post("/", taskController.create);
taskRouter.put("/", taskController.update);
taskRouter.get("/", taskController.getByrojectyId);
taskRouter.get("/count", taskController.count);
taskRouter.get("/getTask", taskController.getByTaskid);
taskRouter.get("/getComment", taskController.taskComments);

module.exports = taskRouter;
