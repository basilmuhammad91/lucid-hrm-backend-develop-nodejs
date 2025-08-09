const attendanceRequestRouter = require("express").Router();
const attendanceRequestController = require("../../controllers/AttendaceRequest/AttendaceRequest");
const { verifyUser } = require("../../utils/auth");
attendanceRequestRouter.post(
  "/create",
  attendanceRequestController.createAttendanceRequest
);
attendanceRequestRouter.get(
  "/",
  attendanceRequestController.getAttendanceRequest
);
attendanceRequestRouter.post(
  "/update",
  attendanceRequestController.updateAttendanceRequest
);

module.exports = attendanceRequestRouter;
