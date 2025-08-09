const responses = require("../../constants/responses");
const { Op, Sequelize } = require("sequelize");
const EmployeeNotification = require("../../models/EmployeeNotification");
const UserRole = require("../../models/UserRole");
const AdminNotification = require("../../models/AdminNotification");
const { v4: uuidv4 } = require("uuid");

const createEmployeeNotification = async ({ userId, notificationData }) => {
  try {
    const notificationId = uuidv4();
    let data = await EmployeeNotification.findOne({ where: { userId } });
    if (data) {
      let notifications = data.dataValues.notification;
      notifications.push({ id: notificationId, ...notificationData });
      await EmployeeNotification.update(
        { notification: notifications },
        { where: { userId } }
      );
    } else {
      data = await EmployeeNotification.create({
        userId,
        notification: [{ id: notificationId, ...notificationData }],
      });
    }
    return data;
  } catch (e) {
    console.log("error while creating employee notification", e.message);
  }
};

const getUserNotificationById = async (req, res, next) => {
  try {
    const { userId } = req.query;
    let data = await EmployeeNotification.findOne({ where: { userId } });
    if (data) {
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
          data: data,
        })
      );
      return;
    } else {
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
          data: "No Record Found",
        })
      );
      return;
    }
  } catch (e) {
    res.send(
      responses.genericResponse(500, false, null, {
        message: e.message,
      })
    );
  }
};
const createAdminNotification = async ({ message, type }) => {
  try {
    const userRoles = await UserRole.findAll({
      where: {
        role_id: 2,
      },
    });

    const adminUserIds = userRoles.map(
      (userRole) => userRole?.dataValues?.user_id
    );
    const adminNotifications = [];

    for (const userId of adminUserIds) {
      const adminNotification = await AdminNotification.create({
        message,
        type,
        userId,
        status: "unread",
      });
      adminNotifications.push(adminNotification);
    }

    return adminNotifications;
  } catch (e) {
    console.log("error while creating admin notification", e.message);
  }
};
const updateAdminNotification = async (req, res, next) => {
  try {
    const { id, userId } = req.body;
    if (id) {
      await AdminNotification.update(
        {
          status: "read",
        },
        {
          where: { id: id, userId: userId },
        }
      );
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
        })
      );
      return;
    } else {
      await AdminNotification.update(
        {
          status: "read",
        },
        {
          where: { userId: userId },
        }
      );
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
        })
      );
      return;
    }
  } catch (e) {
    console.log("error while  employee notification", e.message);
    return e;
  }
};
const updateEmployeeNotification = async (req, res, next) => {
  try {
    const { notificationId, userId } = req.body;

    const data = await EmployeeNotification.findOne({ where: { userId } });
    if (data) {
      const notifications = data.dataValues.notification;
      const index = notifications.findIndex((n) => n.id === notificationId);
      if (index !== -1) {
        notifications[index].read = true;
        await EmployeeNotification.update(
          { notification: notifications },
          { where: { userId } }
        );
        res.status(200).json({ success: true });
      } else {
        res.status(404).json({ error: "Notification not found" });
      }
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (e) {
    console.log("error while updating employee notification", e.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
const updateEmployeeAllNotification = async (req, res, next) => {
  try {
    const { userId } = req.body;

    const data = await EmployeeNotification.findOne({ where: { userId } });
    if (data) {
      const notifications = data.dataValues.notification;
      notifications.forEach((n) => (n.read = true)); // set all notifications as read
      await EmployeeNotification.update(
        { notification: notifications },
        { where: { userId } }
      );
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (e) {
    console.log("error while updating employee notification", e.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getAdminNotificationById = async (req, res, next) => {
  const { userId } = req.query;
  try {
    let data = await AdminNotification.findAll({ where: { userId } });
    if (data) {
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
          data: data,
        })
      );
      return;
    } else {
      res.send(
        responses.genericResponse(200, true, {
          message: responses.SUCCESS,
          data: "No Record Found",
        })
      );
      return;
    }
  } catch (e) {
    res.send(
      responses.genericResponse(500, false, null, {
        message: e.message,
      })
    );
  }
};
module.exports = {
  createEmployeeNotification,
  getUserNotificationById,
  createAdminNotification,
  getAdminNotificationById,
  updateAdminNotification,
  updateEmployeeNotification,
  updateEmployeeAllNotification
};
