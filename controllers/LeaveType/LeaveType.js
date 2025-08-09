const responses = require("../../constants/responses");
// const userService = require("../../services/User/User");
const leaveTypeService = require("../../services/LeaveType/LeaveType");

const createLeaveType = async (req, res, next) => {
  try {
    const { leave_type_name, max_days_per_year } = req.body;
    let userInfo = {
      leave_type_name,
      max_days_per_year,
    };
    const Data = await leaveTypeService.createLeaveTypeService(userInfo);
    if (!Data) {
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
        data: Data,
      })
    );
    return;
  } catch (e) {
    next(e);
  }
};

const getLeaveType = async (req, res, next) => {
  try {
    const data = await leaveTypeService.getLeaveTypeService();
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

module.exports = {
  createLeaveType,
  getLeaveType,
};
