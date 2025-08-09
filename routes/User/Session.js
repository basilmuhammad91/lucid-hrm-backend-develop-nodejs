const sessionRouter = require("express").Router();
const sessionController = require("../../controllers/User/Session");
const {
  verifyUserOnLogin,
  verifyUserByAdminApproval,
} = require("../../utils/auth.js"); //Passport authentication functions

sessionRouter.post(
  "/login",
  verifyUserOnLogin,
  verifyUserByAdminApproval,
  sessionController.login
);
sessionRouter.get("/loginFailed", sessionController.loginFailed);

module.exports = sessionRouter;
