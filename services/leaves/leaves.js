const LeaveRequest = require("../../models/Leave_Requests");
const LeaveTypes = require("../../models/LeaveTypes");
const EmployeeLeave = require("../../models/EmployeeLeave");
const User = require("../../models/User");

const applyforleave = async (leaveinfo) => {
  const { userId, leaveTypeId, start_date, end_date, reason } = leaveinfo;
  try {
    // Asking Days
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    const differenceInMilliseconds = endDate.getTime() - startDate.getTime();
    const askingLeaveDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);

    // Total Leave Type Days
    const leaveTypeDays = await LeaveTypes.findAll({
      where: {
        id: leaveTypeId,
      },
    });
    if (leaveTypeDays.length === 0) {
      throw new Error("Invalid leave type id.");
    }
    const totalLeaveTypeDays = leaveTypeDays[0].dataValues.max_days_per_year;

    // Total Employee Leave Available
    const year = startDate.getFullYear();
    const yearString = year.toString();
    let LeaveAvailable = await EmployeeLeave.findAll({
      where: {
        userId: userId,
        leaves_year: yearString,
        leaveTypeId: leaveTypeId,
      },
    });
    if (LeaveAvailable.length === 0) {
      // No leave record found for this user and leave type, so create a new record with maximum leave balance
      await EmployeeLeave.create({
        userId,
        leaveTypeId,
        leaves_year: yearString,
        total_leaves_taken: 0,
        leave_balance: totalLeaveTypeDays,
      });
      // Get the newly created record
      LeaveAvailable = await EmployeeLeave.findAll({
        where: {
          userId: userId,
          leaves_year: yearString,
          leaveTypeId: leaveTypeId,
        },
      });
    }
    const lastElementIndex = LeaveAvailable.length - 1;
    const totalEmployeeLeaveAvailable =
      LeaveAvailable[lastElementIndex].dataValues.leave_balance;
    const totalEmployeeLeaveTaken =
      LeaveAvailable[lastElementIndex].dataValues.total_leaves_taken;
    const LeaveTypeAvailableDays =
      LeaveAvailable[lastElementIndex].dataValues.leaveTypeId;
    if (LeaveTypeAvailableDays !== leaveTypeId) {
      throw new Error("Invalid leave type id for employee.");
    }

    if (askingLeaveDays > totalEmployeeLeaveAvailable) {
      throw new Error("Insufficient leave balance.");
    }

    if (askingLeaveDays > totalLeaveTypeDays) {
      throw new Error(
        "Leave duration exceeds the limit for selected leave type."
      );
    }

    const leave = await LeaveRequest.create({
      userId,
      leaveTypeId,
      start_date,
      end_date,
      reason,
      status: "pending",
    });
    return leave;
  } catch (error) {
    throw error;
  }
};

const leaveRequestByid = async (userId) => {
  try {
    const leaveRequesData = await LeaveRequest.findAll({
      where: {
        userId: userId,
      },
      include: {
        model: LeaveTypes,
        attributes: ["id", "leave_type_name"],
      },
      order: [["createdAt", "DESC"]],
    });
    return leaveRequesData;
  } catch (error) {
    console.log(error);
  }
};
const getLeaveByReqIdService = async (id) => {
  try {
    const leaveRequesData = await LeaveRequest.findAll({
      where: {
        id: id,
      },
    });
    return leaveRequesData;
  } catch (error) {
    console.log(error);
  }
};
const getAllLeavesService = async () => {
  try {
    const leaveRequesData = await LeaveRequest.findAll({
      include: [
        {
          model: LeaveTypes,
          attributes: ["id", "leave_type_name"],
        },
        {
          model: User,
          attributes: ["first_name", "last_name"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    return leaveRequesData;
  } catch (error) {
    console.log(error);
  }
};

const updateRequestStatusService = async ({
  id,
  userId,
  status,
  leaveTypeId,
  end_date,
  start_date,
}) => {
  if (status === "approved") {
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    const totalLeaveDays =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);

    const leaveType = await LeaveTypes.findByPk(leaveTypeId);
    if (!leaveType) {
      throw new Error("Invalid leave type id.");
    }
    const { max_days_per_year } = leaveType;

    const year = startDate.getFullYear();
    const yearString = year.toString();
    const lastLeaveAvailable = await EmployeeLeave.findOne({
      attributes: ["leave_balance", "total_leaves_taken", "leaveTypeId"],
      where: {
        userId,
        leaveTypeId,
        leaves_year: yearString,
      },
      order: [["id", "DESC"]],
    });

    let totalEmployeeLeaveAvailable, totalEmployeeLeaveTaken;
    if (!lastLeaveAvailable) {
      // create new record if no matching record is found
      totalEmployeeLeaveAvailable = max_days_per_year;
      totalEmployeeLeaveTaken = 0;
      await EmployeeLeave.create({
        userId,
        leaveTypeId,
        leaves_year: yearString,
        total_leaves_taken: totalEmployeeLeaveTaken,
        leave_balance: totalEmployeeLeaveAvailable - totalLeaveDays,
      });
    } else {
      ({
        leave_balance: totalEmployeeLeaveAvailable,
        total_leaves_taken: totalEmployeeLeaveTaken,
      } = lastLeaveAvailable);
    }

    if (
      totalLeaveDays > max_days_per_year ||
      totalLeaveDays > totalEmployeeLeaveAvailable
    ) {
      throw new Error("Insufficient leave balance or invalid leave type.");
    }

    await LeaveRequest.update(
      {
        status: "approved",
      },
      {
        where: { id, userId },
      }
    );

    await EmployeeLeave.create({
      userId,
      leaveTypeId,
      leaves_year: yearString,
      total_leaves_taken: totalEmployeeLeaveTaken + totalLeaveDays,
      leave_balance: totalEmployeeLeaveAvailable - totalLeaveDays,
    });

    return "Leave Approved";
  } else {
    await LeaveRequest.update(
      {
        status,
      },
      {
        where: { id, userId },
      }
    );

    return `Leave Request ${status}!`;
  }
};
module.exports = {
  applyforleave,
  leaveRequestByid,
  getAllLeavesService,
  getLeaveByReqIdService,
  updateRequestStatusService,
};
