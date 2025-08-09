const NotificatiionRouter = require("express").Router();
const notificationController = require("../../controllers/Notification/Notification");

// leaveTypeRouter.post("/create", LeaveTypeController.createLeaveType);
NotificatiionRouter.get(
  "/getUserNotification",
  notificationController.getUserNotificationById
);
NotificatiionRouter.get(
  "/getAdminNotificationById",
  notificationController.getAdminNotificationById
);
NotificatiionRouter.put(
  "/updateAdminNotification",
  notificationController.updateAdminNotification
);
NotificatiionRouter.put(
  "/updateEmployeeNotification",
  notificationController.updateEmployeeNotification
);
NotificatiionRouter.put(
  "/updateEmployeeAllNotification",
  notificationController.updateEmployeeAllNotification
);

module.exports = NotificatiionRouter;
