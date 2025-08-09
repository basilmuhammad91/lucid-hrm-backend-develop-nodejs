const LeaveType = require("../../models/LeaveTypes");

const createLeaveTypeService = async (userInfo) => {
  const { leave_type_name, max_days_per_year } = userInfo;
  try {
    const data = await LeaveType.create({
      leave_type_name: leave_type_name,
      max_days_per_year: max_days_per_year,
    });
    if (!data) {
      return false;
    }
    return data;
  } catch (error) {
    console.error(error);
  }
};

const getLeaveTypeService = async () => {
  try {
    const userData = await LeaveType.findAll({});
    if (!userData) {
      return false;
    }
    return userData;
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  createLeaveTypeService,
  getLeaveTypeService,
};
