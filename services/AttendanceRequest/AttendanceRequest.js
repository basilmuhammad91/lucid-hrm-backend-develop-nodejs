const { Sequelize } = require("sequelize");
const AttendanceRequest = require("../../models/AttendanceRequest");
const Attendance = require("../../models/Attendance");
const User = require("../../models/User");
const createAttendanceRequest = async (attendanceInfo) => {
  const { date, userId, check_in_time, check_out_time, reason } =
    attendanceInfo;
  try {
    const attendance = await AttendanceRequest.create({
      userId,
      date,
      check_in_time,
      check_out_time,
      reason,
      status: "pending",
    });
    if (!attendance) {
      return false;
    }
    return attendance;
  } catch (error) {
    console.error(error);
  }
};
const getAttendanceRequestService = async (userInfo) => {
  const { user_id, date } = userInfo;
  try {
    let userData;
    if (user_id && date) {
      userData = await AttendanceRequest.findAll({
        where: {
          user_id: user_id,
          date: new Date(date),
        },
        include: {
          model: User,
          required: false,
          attributes: ["id", "email", "first_name", "last_name"],
        },
        order: [["created_at", "DESC"]],
      });
    } else if (user_id) {
      userData = await AttendanceRequest.findAll({
        where: {
          user_id: user_id,
        },
        include: {
          model: User,
          required: false,
          attributes: ["id", "email", "first_name", "last_name"],
        },
      });
    } else if (date) {
      userData = await AttendanceRequest.findAll({
        where: {
          date: new Date(date),
        },
        include: {
          model: User,
          required: false,
          attributes: ["id", "email", "first_name", "last_name"],
        },
        order: [["created_at", "DESC"]],
      });
    } else {
      userData = await AttendanceRequest.findAll({
        include: {
          model: User,
          required: false,
          attributes: ["id", "email", "first_name", "last_name"],
        },
      });
    }
    if (!userData) {
      return false;
    }
    return userData;
  } catch (error) {
    console.error(error);
  }
};

const updateAttendanceRequestService = async (attendanceInfo) => {
  const { id, date, user_id, status } = attendanceInfo;
  try {
    userData = await AttendanceRequest.findAll({
      where: {
        id: id,
        date: new Date(date),
        user_id: user_id,
      },
    });
    // console.log( userData[0]?.dataValues, "userData-1");
    const data = await userData[0]?.dataValues;
    if (status === "approved") {
      const updatedData = await AttendanceRequest.update(
        {
          status: "approved",
        },
        {
          where: { id: id },
        }
      );
      const attendanceUpdated = await Attendance.bulkCreate([
        {
          activity_date: data?.date,
          activity_type: "check_in",
          activity_time: data?.check_in_time,
          userId: data?.userId,
        },
        {
          activity_date: data?.date,
          activity_type: "check_out",
          activity_time: data?.check_out_time,
          userId: data?.userId,
        },
      ]);
      if (!updatedData || !attendanceUpdated) {
        return false;
      }
      return "Attendance Request Approved";
    } else {
      const updatedData = await AttendanceRequest.update(
        {
          status: "rejected",
        },
        {
          where: { id: id },
        }
      );
      if (!updatedData) {
        return false;
      }
      return "Attendance Request Rejected";
    }
  } catch (error) {
    console.error(error);
  }
};
module.exports = {
  createAttendanceRequest,
  getAttendanceRequestService,
  updateAttendanceRequestService,
};
