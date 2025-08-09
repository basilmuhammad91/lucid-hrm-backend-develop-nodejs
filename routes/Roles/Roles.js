const roleRouter = require("express").Router();
const roleController = require("../../controllers/Roles/Role");

roleRouter.get("/", roleController.Get);
roleRouter.post("/", roleController.Create);


module.exports = roleRouter;
