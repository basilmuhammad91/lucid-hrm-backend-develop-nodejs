const userRouter = require("express").Router();
const userController = require("../../controllers/User/User");

userRouter.get("/", userController.get);
userRouter.get("/:id", userController.getbyId);
userRouter.post("/", userController.register);
userRouter.put("/:id", userController.update);

module.exports = userRouter;
