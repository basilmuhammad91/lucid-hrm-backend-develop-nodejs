const responses = require("../../constants/responses");
const attendanceRequestService = require("../../services/AttendanceRequest/AttendanceRequest");

const createAttendanceRequest = async (req, res, next) => {
  try {
    const { date, userId, check_in_time, check_out_time, reason } = req.body;
    let attendanceInfo = {
      date,
      userId,
      check_in_time,
      check_out_time,
      reason,
    };
    const attendance = await attendanceRequestService.createAttendanceRequest(
      attendanceInfo
    );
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
        message: "Attendance Request Sent Successfully!",
        data: attendance,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};
const updateAttendanceRequest = async (req, res, next) => {
  try {
    const { id, date, user_id, status } = req.body;
    let attendanceInfo = {
      id,
      date,
      user_id,
      status,
    };
    const attendance =
      await attendanceRequestService.updateAttendanceRequestService(
        attendanceInfo
      );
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
const getAttendanceRequest = async (req, res, next) => {
  try {
    const { user_id, date } = req.query;
    let attendanceInfo = {
      date,
      user_id,
    };
    const attendance =
      await attendanceRequestService.getAttendanceRequestService(
        attendanceInfo
      );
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

module.exports = {
  createAttendanceRequest,
  getAttendanceRequest,
  updateAttendanceRequest,
};
