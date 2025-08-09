const responses = require("../../constants/responses");
const leaveServices = require("../../services/leaves/leaves");
const errorResponses = require("../../constants/errorResponses");

const applyLeaveRequest = async (req, res, next) => {
  try {
    const leaveinfo = req.body;
    const leave = await leaveServices.applyforleave(leaveinfo);
    if (!leave) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return await res.send(
      responses.genericResponse(
        200,
        true,
        leave,
        null,
        "Leave Request Sent Successfully!"
      )
    );
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error, error.message));
  }
};
const leaveRequestByid = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const data = await leaveServices.leaveRequestByid(userId);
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
const getAllLeaves = async (req, res) => {
  try {
    const data = await leaveServices.getAllLeavesService();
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
const getAllLeavesByReqId = async (req, res) => {
  try {
    const { id } = req.query;
    const data = await leaveServices.getLeaveByReqIdService(id);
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
const updateRequestStatus = async (req, res) => {
  try {
    const { id, userId, status, leaveTypeId, end_date, start_date } = req.body;
    let userInfo = {
      id,
      userId,
      status,
      leaveTypeId,
      end_date,
      start_date,
    };
    const leave = await leaveServices.updateRequestStatusService(userInfo);
    if (!leave) {
      return res.send(
        responses.genericResponse(500, true, null, {
          message: errorResponses.FAILURE,
        })
      );
    }
    return await res.send(
      responses.genericResponse(200, true, leave, null, leave)
    );
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error: error.message,
    });
  }
};
module.exports = {
  applyLeaveRequest,
  leaveRequestByid,
  getAllLeaves,
  getAllLeavesByReqId,
  updateRequestStatus,
};
