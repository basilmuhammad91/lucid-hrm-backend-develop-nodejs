const { Sequelize } = require("sequelize");
const User = require("../../models/User");
const Attendance = require("../../models/Attendance");
const Op = Sequelize.Op;

const createAttendance = async (attendanceInfo) => {
  const { activity_type, userId } = attendanceInfo;
  try {
    const attendance = await Attendance.create({
      activity_date: new Date().toISOString().slice(0, 10),
      activity_type: activity_type,
      activity_time: new Date().toLocaleTimeString(),
      userId: userId,
    });
    if (!attendance) {
      return false;
    }
    return attendance;
  } catch (error) {
    console.error(error);
  }
};

// comments
const getProgressService = async (userInfo) => {
  const { user_id, from_date, to_date } = userInfo;
  try {
    const userData = await Attendance.findAll({
      where: {
        user_id: user_id,
        created_at: {
          [Sequelize.Op.and]: [
            { [Sequelize.Op.gte]: `${from_date} 00:00:00` },
            { [Sequelize.Op.lte]: `${to_date} 23:59:59` },
          ],
        },
      },
    });
    const apidata = userData;
    const data = [];

    apidata.forEach((activity) => {
      const date = new Date(activity.activity_date).toISOString().split("T")[0];
      let index = data.findIndex((d) => d.date === date);
      if (index === -1) {
        data.push({
          date: date,
          check_in_time: null,
          check_out_time: null,
        });
        index = data.length - 1;
      }
      if (activity.activity_type === "check_in") {
        if (data[index].check_in_time === null) {
          data[index].check_in_time = activity.activity_time;
        }
      } else if (activity.activity_type === "check_out") {
        data[index].check_out_time = activity.activity_time;
      }
    });

    console.log(data);

    if (!userData) {
      return false;
    }
    return userData;
  } catch (error) {
    console.error(error);
  }
};
const getAttendanceForEmployeeService = async (userInfo) => {
  const { user_id, from_date, to_date } = userInfo;
  try {
    const userData = await Attendance.findAll({
      where: {
        user_id: user_id,
        created_at: {
          [Sequelize.Op.and]: [
            { [Sequelize.Op.gte]: `${from_date} 00:00:00` },
            { [Sequelize.Op.lte]: `${to_date} 23:59:59` },
          ],
        },
      },
      order: [["activity_date", "ASC"]],
    });
    const apidata = userData;
    const data = [];

    apidata.forEach((activity) => {
      const date = new Date(activity.activity_date).toISOString().split("T")[0];
      let index = data.findIndex((d) => d.date === date);
      if (index === -1) {
        data.push({
          date: date,
          check_in_time: null,
          check_out_time: null,
        });
        index = data.length - 1;
      }
      if (activity.activity_type === "check_in") {
        if (data[index].check_in_time === null) {
          data[index].check_in_time = activity.activity_time;
        }
      } else if (activity.activity_type === "check_out") {
        data[index].check_out_time = activity.activity_time;
      }
    });
    if (!data) {
      return false;
    }
    return data;
  } catch (error) {
    console.error(error);
  }
};

const getAttendanceService = async (userInfo) => {
  const { user_id, activity_date } = userInfo;
  try {
    let userData;
    if (user_id && activity_date) {
      userData = await Attendance.findAll({
        where: {
          user_id: user_id,
          activity_date: new Date(activity_date),
        },
      });
    } else if (user_id) {
      userData = await Attendance.findAll({
        where: {
          user_id: user_id,
        },
      });
    } else if (activity_date) {
      userData = await Attendance.findAll({
        where: {
          activity_date: new Date(activity_date),
        },
      });
    } else {
      userData = await Attendance.findAll({});
    }
    if (!userData) {
      return false;
    }
    return userData;
  } catch (error) {
    console.error(error);
  }
};

const getAttendanceEmployeeWiseService = async (fromDate, toDate) => {
  try {
    const results = await Attendance.findAll({
      attributes: [
        "user_id",
        [Sequelize.fn("DATE", Sequelize.col("activity_date")), "activity_date"],
        [
          Sequelize.fn(
            "SUM",
            Sequelize.literal(
              'CASE WHEN activity_type = "check_in" THEN 1 ELSE 0 END'
            )
          ),
          "check_in_count",
        ],
        [
          Sequelize.fn(
            "SUM",
            Sequelize.literal(
              'CASE WHEN activity_type = "check_out" THEN 1 ELSE 0 END'
            )
          ),
          "check_out_count",
        ],
      ],
      where: {
        activity_date: {
          [Op.between]: [fromDate, toDate],
        },
        // [Op.not]: Sequelize.where(Sequelize.fn('DAYSOFWEEK', Sequelize.col('activity_date')), [2])
      },
      include: {
        model: User,
        required: false,
        attributes: ["id", "email", "first_name", "last_name"],
      },
      group: ["user_id", "activity_date"],
    });

    const attendanceData = {};
    let name = "attendance";
    results.forEach((result) => {
      const { activity_date, user_id, user, check_in_count, check_out_count } =
        result.dataValues;
      const status = check_in_count > 0 && check_out_count > 0 ? true : false;
      if (!attendanceData[user_id]) {
        attendanceData[user_id] = {};
        attendanceData[user_id][name] = [];
      }
      attendanceData[user_id]["employee"] = { ...user.dataValues };
      // attendanceData[user_id][name][activity_date] = { isPresent: status, date: activity_date };
      attendanceData[user_id][name].push({
        isPresent: status,
        date: activity_date,
      });
    });

    return attendanceData;
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  createAttendance,
  getProgressService,
  getAttendanceService,
  getAttendanceEmployeeWiseService,
  getAttendanceForEmployeeService,
};
