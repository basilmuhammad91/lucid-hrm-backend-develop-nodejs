const leaveTypeRouter = require("express").Router();
const LeaveTypeController = require("../../controllers/LeaveType/LeaveType");

leaveTypeRouter.post("/create", LeaveTypeController.createLeaveType);
leaveTypeRouter.get("/get", LeaveTypeController.getLeaveType);

module.exports = leaveTypeRouter;
