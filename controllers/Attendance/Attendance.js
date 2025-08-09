const responses = require("../../constants/responses");
const userService = require("../../services/User/User");
const attendanceService = require("../../services/Attendance/Attendance");
const Attendance = require("../../models/Attendance");
const { Op, Sequelize } = require("sequelize");
const moment = require("moment");
const createAttendance = async (req, res, next) => {
  try {
    const { activity_type, userId } = req.body;
    let attendanceInfo = {
      // date: date,
      activity_type: activity_type,
      // activity_date_time: activity_date_time,
      userId: userId,
    };
    const attendance = await attendanceService.createAttendance(attendanceInfo);
    if (!attendance) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
      return;
    }
    res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: attendance,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};

const getProgressReport = async (req, res, next) => {
  try {
    const { user_id, from_date, to_date } = req.query;
    let userInfo = {
      to_date: to_date,
      from_date: from_date,
      user_id: user_id,
    };
    const data = await attendanceService.getProgressService(userInfo);
    if (!data) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
      return;
    }
    res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: data,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};
const getAttendance = async (req, res, next) => {
  try {
    const { user_id, activity_date } = req.query;
    let userInfo = {
      user_id,
      activity_date,
    };
    const data = await attendanceService.getAttendanceService(userInfo);
    if (!data) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
      return;
    }
    res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: data,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};

const getUserActiveHours = async (req, res, next) => {
  try {
    const { user_id, activity_date } = req.query;
    let userInfo = {
      user_id,
      activity_date,
    };
    const data = await attendanceService.getAttendanceService(userInfo);
    if (!data) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
      return;
    }
    let type = "";
    let previousDateTime = "";
    let seconds = 0;
    for (let i = 0; i < data.length; i++) {
      let date_time = new Date(
        `${moment(data[i].dataValues.activity_date).format("YYYY-MM-DD")} ${
          data[i].dataValues.activity_time
        }`
      );
      if (type != data[i].dataValues.activity_type && previousDateTime) {
        seconds =
          seconds + moment(date_time).diff(moment(previousDateTime), "seconds");
      }
      type = data[i].dataValues.activity_type;
      previousDateTime = date_time;
    }
    const minutes = seconds / 60;
    const hours = minutes / 60;
    const roundedNum = hours.toFixed(2);
    const TotalHoursData = `${roundedNum} hrs`;
    const finalData = {
      date: activity_date,
      hous: TotalHoursData,
    };
    res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: finalData,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};
const getAttendanceDataForAdmin = async (req, res, next) => {
  try {
    const { fromDate, toDate } = req.query;
    const data = await attendanceService.getAttendanceEmployeeWiseService(
      fromDate,
      toDate
    );
    if (!data) {
      return res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
    }
    return res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: data,
      })
    );
  } catch (e) {
    next(e);
  }
};
const getAttendanceDataForEmployee = async (req, res, next) => {
  try {
    const { user_id, from_date, to_date } = req.query;
    const userInfo = {
      user_id,
      from_date,
      to_date,
    };
    const data = await attendanceService.getAttendanceForEmployeeService(
      userInfo
    );
    if (!data) {
      return res.send(
        responses.genericResponse(500, false, null, {
          message: responses.FAILED,
        })
      );
    }
    return res.send(
      responses.genericResponse(200, true, {
        message: responses.SUCCESS,
        data: data,
      })
    );
  } catch (e) {
    next(e);
  }
};

module.exports = {
  createAttendance,
  getProgressReport,
  getAttendance,
  getUserActiveHours,
  getAttendanceDataForAdmin,
  getAttendanceDataForEmployee,
};
