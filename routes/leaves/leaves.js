const leaverRouter = require("express").Router();
const leaveController = require("../../controllers/leaves/leaves");
const { verifyUser } = require("../../utils/auth");

// leaverRouter.post("/create", leaveController.applyLeaveRequest);
leaverRouter.get(
  "/getAllLeaveRequestByEmployeeId",
  leaveController.leaveRequestByid
);
leaverRouter.get("/getAll", leaveController.getAllLeaves);
leaverRouter.get("/getAllByRequestId", leaveController.getAllLeavesByReqId);
leaverRouter.post("/create", leaveController.applyLeaveRequest);
leaverRouter.put("/update", leaveController.updateRequestStatus);

module.exports = leaverRouter;
