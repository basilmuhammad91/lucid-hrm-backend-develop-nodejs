const User = require("../../models/User");
const Project = require("../../models/Project");
const Task = require("../../models/Task");
const UserRole = require("../../models/UserRole");
const Attendance = require("../../models/Attendance");
const LeaveRequests = require("../../models/Leave_Requests");
const AttendanceRequest = require("../../models/AttendanceRequest");
const LeaveType = require("../../models/LeaveTypes");
const EmployeeLeave = require("../../models/EmployeeLeave");
const UserProject = require("../../models/UserProject");
const { _ } = require("lodash");
const { Op } = require("sequelize");
const moment = require("moment/moment");
const sequelize = require("../../config/db.config");

const count = async () => {
  try {
    const todayDate = new Date().toISOString().slice(0, 10);
    const todayAttendance = await Attendance.count({
      distinct: true,
      col: "user_id",
      where: { activity_date: new Date(todayDate) },
    });
    const pendinguser = User.count({
      where: { status: "Pending" },
    });
    const pendingAttendanceReq = AttendanceRequest.count({
      where: { status: "pending" },
    });
    const pendingLeaveReq = LeaveRequests.count({
      where: { status: "pending" },
    });
    const today = new Date();
    today.setHours(0, 0, 0, 0); // set the time to midnight
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // set to the next day
    const todayLeaveRequests = await LeaveRequests.findAll({
      where: {
        createdAt: {
          [Op.gte]: today,
          [Op.lt]: tomorrow,
        },
      },
    });
    const Taskcount = Task.count();
    const Projectcount = Project.count();
    const user = await User.count();
    const admin = UserRole.count({ where: { $role_id$: 1 } });
    const employee = UserRole.count({ where: { $role_id$: 2 } });
    const genders = ["male", "female"];
    const countgender = genders.map((gender) =>
      User.count({ where: { gender: gender } })
    );
    const approvedUser = await User.count({ where: { status: "Approved" } });
    const totalAbsent = approvedUser - todayAttendance;
    const completeProjects = Project.count({
      where: { status: "Completed" },
    });
    const ongoingProjects = Project.count({
      where: { status: "Ongoing" },
    });
    const inProgressTask = Task.count({
      where: { status: "Inprogress" },
    });
    const closedTask = Task.count({
      where: { status: "Close" },
    });
    const allCounts = await Promise.all([
      ...countgender,
      pendinguser,
      Taskcount,
      Projectcount,
      user,
      admin,
      employee,
      todayAttendance,
      pendingAttendanceReq,
      pendingLeaveReq,
      totalAbsent,
      todayLeaveRequests.length,
      completeProjects,
      ongoingProjects,
      inProgressTask,
      closedTask,
    ]);
    const countname = [
      "male",
      "female",
      "pendinguser",
      "task",
      "project",
      "user",
      "admin",
      "employee",
      "todayAttendance",
      "pendingAttendanceReq",
      "pendingLeaveReq",
      "totalAbsent",
      "todayLeaves",
      "completeProjects",
      "ongoingProjects",
      "inProgressTask",
      "closedTask",
    ];
    const countEntries = Object.entries(allCounts);
    const count = countEntries.reduce((acc, [key, value]) => {
      acc.push({ key: countname[key], value });
      return acc;
    }, []);
    if (!allCounts) {
      return false;
    }
    return { count };
  } catch (error) {
    console.log(error);
  }
};

const employeeCountService = async (userId) => {
  try {
    const leaveType = await LeaveType.findAll({});
    let totalLeaves = 0;
    for (let i = 0; i < leaveType.length; i++) {
      totalLeaves += leaveType[i].dataValues.max_days_per_year;
    }
    const EmployeeLeaveData = await EmployeeLeave.findAll({
      where: {
        userId,
      },
    });
    const groupedData = _.groupBy(EmployeeLeaveData, "leaveTypeId");
    let totalAvailableLeaves = 0;
    for (let leaveTypeId in groupedData) {
      const sortedData = _.orderBy(groupedData[leaveTypeId], "id", "desc");
      totalAvailableLeaves += sortedData[0].leave_balance;
    }
    const approvedLeaves = await LeaveRequests.count({
      where: {
        userId,
        status: "approved",
      },
    });
    const rejectedLeaves = await LeaveRequests.count({
      where: {
        userId,
        status: "rejected",
      },
    });
    const attendanceApproved = await AttendanceRequest.count({
      where: {
        user_id: userId,
        status: "approved",
      },
    });
    const attendanceReject = await AttendanceRequest.count({
      where: {
        user_id: userId,
        status: "rejected",
      },
    });
    const totalUserProjects = await UserProject.count({
      where: {
        user_id: userId,
      },
    });
    const totalOngoingProjects = await Project.count({
      where: {
        status: "Ongoing",
      },
      include: {
        model: User,
        where: {
          id: userId,
        },
      },
    });
    const data = [
      {
        totalLeaves,
        totalAvailableLeaves,
        approvedLeaves,
        rejectedLeaves,
        attendanceApproved,
        attendanceReject,
        totalUserProjects,
        totalOngoingProjects,
      },
    ];

    if (!data) {
      return false;
    }
    return data;
  } catch (error) {
    console.error(error);
  }
};
















// const LineChartData = async () => {
//   try {
//     // Get attendance data for all months with non-zero count
//     const attendanceData = await User.findAll({
//       attributes: [
//         [sequelize.fn('DATE_FORMAT', sequelize.col('created_at'), '%b'), 'month'],
//         [sequelize.fn('COUNT', sequelize.col('*')), 'count'],
//       ],
//       group: ['month'],
//       having: sequelize.where(sequelize.fn('COUNT', sequelize.col('*')), '>', 0),
//       raw: true,
//     });

//     // Create an object with keys for all months of the year
//     const allMonths = moment.monthsShort();
//     const monthObject = {};
//     allMonths.forEach((month, index) => {
//       monthObject[month] = 0;
//     });

//     // Add attendance data to month object and create final chart data
//     const lineChartData = attendanceData.reduce((result, { month, count }, index) => {
//       const monthIndex = result.findIndex(item => item.month === month);
//       if (monthIndex >= 0) {
//         result[monthIndex].employess += count;
//       } else {
//         result.push({ id: result.length + 1, month, employess: count });
//       }
//       return result;
//     }, []);
    
//     const sortedChartData = lineChartData.sort((a, b) => moment(a.month, "MMM DD") - moment(b.month, "MMM DD"));
//     let currentCount = 0;
//     let currentMonth = '';
//     const finalChartData = sortedChartData.reduce((result, { id, month, employess }, index) => {
//       // Add missing months with zero attendance count
//       const currentMonthIndex = allMonths.indexOf(currentMonth);
//       const missingMonths = allMonths.slice(currentMonthIndex + 1, allMonths.indexOf(month));
//       missingMonths.forEach(missingMonth => {
//         result.push({ id: result.length + 1, month: missingMonth, employess: 0 });
//       });

//       currentMonth = month;
//       result.push({ id, month, employess });
//       return result;
//     }, []);

//     // Add missing months for the remaining months of the year
//     const lastMonth = finalChartData[finalChartData.length - 1].month;
//     const lastMonthIndex = allMonths.indexOf(lastMonth);
//     const remainingMonths = allMonths.slice(lastMonthIndex + 1);
//     remainingMonths.forEach(remainingMonth => {
//       finalChartData.push({ id: finalChartData.length + 1, month: remainingMonth, employess: 0 });
//     });

//     console.log(finalChartData);
//     return finalChartData;
//   } catch (error) {
//     console.log(error);
//   }
// };

   
const LineChartData = async () => {
  try {
    const currentYear = moment().year(); // get current year

    const attendanceData = await User.findAll({
      attributes: [
        [sequelize.fn('DATE_FORMAT', sequelize.col('created_at'), '%b'), 'month'],
        [sequelize.fn('COUNT', sequelize.col('*')), 'count'],
      ],
      where: sequelize.where(sequelize.fn('YEAR', sequelize.col('created_at')), currentYear), // filter by current year
      group: ['month'],
      raw: true,
    });

    const lineChartData = attendanceData.reduce((result, { month, count }, index) => {
      const monthIndex = result.findIndex(item => item.month === month);
      if (monthIndex >= 0) {
        result[monthIndex].employess += count;
      } else {
        result.push({ id: result.length + 1, month, employess: count });
      }
      return result;
    }, []);

    const allMonths = moment.monthsShort();
    const finalChartData = allMonths.map((month, index) => {
      const lineChartItem = lineChartData.find(item => item.month === month);
      return {
        id: index + 1,
        month,
        employess: lineChartItem ? lineChartItem.employess:0,
      };
    });

    console.log(finalChartData);
    return finalChartData;
  } catch (error) {
    console.log(error);
  }
};






module.exports = { count, employeeCountService, LineChartData };
