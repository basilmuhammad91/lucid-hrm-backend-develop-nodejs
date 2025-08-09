const attendanceRouter = require("express").Router();
const attendanceController = require("../../controllers/Attendance/Attendance");
const { verifyUser } = require("../../utils/auth");
attendanceRouter.post("/create", attendanceController.createAttendance);
attendanceRouter.get("/progress", attendanceController.getProgressReport);
attendanceRouter.get(
  "/activity-hours-user",
  attendanceController.getUserActiveHours
);
attendanceRouter.get(
  "/employee-attendance-for-admin",
  attendanceController.getAttendanceDataForAdmin
);
attendanceRouter.get(
  "/employee-attendance-for-employee",
  attendanceController.getAttendanceDataForEmployee
);
attendanceRouter.get("/", attendanceController.getAttendance);

module.exports = attendanceRouter;
