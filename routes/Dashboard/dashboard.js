const dashboardrouter = require("express").Router();
const dashboardController = require("../../controllers/Dashboard/dashboard");
const { verifyUser } = require("../../utils/auth");
dashboardrouter.get("/", dashboardController.count);
dashboardrouter.get("/employeeDashbaord", dashboardController.employeeCount);
dashboardrouter.get("/linechart",dashboardController.LintChart)
module.exports = dashboardrouter;
