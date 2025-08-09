const User = require("../../models/User");
const Role = require("../../models/Role");
const UserRole = require("../../models/UserRole");
const Image = require("../../models/Image");
const responses = require("../../constants/responses");
const { Op } = require("sequelize");
const RoleService = require("../../services/Roles/UserRole");
const sequelize = require("../../config/db.config");
const { transporter } = require("../../config/email.config");
const path = require("path");
const fs = require("fs");
const Handlebars = require("handlebars");
const { sendMail } = require("../../middleware/sendMail");
const filePath = path.resolve(__dirname, "../../template/template.html");
const source = fs.readFileSync(filePath, "utf-8").toString();

const register = async (userInfo) => {
  const { email, first_name, last_name, phone_no, password, role_id, status } =
    userInfo;
  const t = await sequelize.transaction();

  try {
    const alreadyExists = await User.findOne({
      where: {
        email: userInfo.email,
      },
    });
    if (alreadyExists) {
      return responses.EMAIL_ALREADY_EXISTS;
    }
    const user = await User.create(
      {
        email: email,
        first_name: first_name,
        last_name,
        phone_no: phone_no,
        password: password,
        status,
      },
      { transaction: t }
    );
    if (!user) {
      return false;
    }
    const roleInfo = { role_id, user_id: user.dataValues.id };
    await RoleService.Create(roleInfo, t);

    await t.commit();
    return user;
  } catch (error) {
    console.log(error);
    await t.rollback();
  }
};
// Username can either be user_name or user_email attribute of the DB
const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({
      where: { email: email },
      include: { model: Role, attributes: ["id"] },
    });
    if (!user) {
      return false;
    }
    return user;
  } catch (error) {
    console.error(error);
  }
};
const get = async (body) => {
  const { start_date, end_date, search, filter } = body;
  let whereCondition = {};
  if (filter) {
    whereCondition = { ...whereCondition, status: filter };
  }
  if (search) {
    whereCondition = {
      ...whereCondition,
      [Op.or]: [
        {
          first_name: { [Op.like]: `%${search}%` },
        },
        {
          last_name: { [Op.like]: `%${search}%` },
        },
        {
          email: { [Op.like]: `%${search}%` },
        },
        sequelize.where(
          sequelize.fn(
            "concat",
            sequelize.col("first_name"),
            " ",
            sequelize.col("last_name")
          ),
          {
            [Op.like]: `%${search}%`,
          }
        ),
      ],
    };
  }
  if (start_date && end_date) {
    // let end_Date = new Date(end_date).toISOString().slice(0, 10) + " 23:59:00";
    whereCondition = {
      ...whereCondition,
      created_at: {
        [Op.between]: [start_date, end_date],
      },
    };
  }
  try {
    const user = await User.findAll({
      where: whereCondition,
      order: [["id", "DESC"]],
      include:[ 
        {
        model: Role,
        attributes: ["id", "role_name"],
        through: {
          attributes: [],
        },
      },
        {
        model: Image,
        attributes: ["image_id", "image_name","image_view_link"],
      },
    ]
    });
    if (!user) {
      return false;
    }
    return user;
  } catch (error) {
    console.error(error);
  }
};
const getbyId = async (id) => {
  try {
    const user = await User.findOne({
      where: { id: id },
      include: {
        model: Role,
        attributes: ["id", "role_name"],
        through: {
          attributes: [],
        },
      },
    });
    if (user && user.dataValues) {
      return user.dataValues;
    }
    return false;
  } catch (error) {
    console.error(error);
  }
};
const getUserByCompanyId = async (id) => {
  try {
    const user = await User.findOne({
      where: { company_id: id },
    });
    if (!user) {
      return false;
    }
    return user;
  } catch (error) {
    console.error(error);
  }
};

const assignEmployeeRole = async (user_id) => {
  try {
    const request = await UserRole.create({
      userId: user_id,
      roleId: 1,
    });
    if (!request) {
      return false;
    }
    return request;
  } catch (error) {
    console.error(error);
  }
};
const assignAdminRole = async (user_id) => {
  try {
    const request = await UserRole.create({
      userId: user_id,
      roleId: 2,
    });
    if (!request) {
      return false;
    }
    return request;
  } catch (error) {
    console.error(error);
  }
};
const update = async (userInfo) => {
  const {
    first_name,
    last_name,
    role_id,
    status,
    id,
    phone_no,
    address,
    city,
    alt_phone_number,
    marital_status,
    cnic,
    skills,
    dob,
    email,
    gender,
  } = userInfo;
  const t = await sequelize.transaction();
  try {
    const user = await User.update(
      {
        first_name,
        last_name,
        status,
        phone_no,
        address,
        city,
        alt_phone_number,
        marital_status,
        cnic,
        skills,
        dob,
        email,
        gender,
      },
      {
        where: {
          id: id,
        },
      },
      { transaction: t }
    );
    if (!user[0]) {
      return false;
    }
    //  send email  when admin approved
    if (status === "Approved") {
      const data = {
        email: email,
        name: `${first_name} ${last_name}`,
        title: "Admin of lucidhrm",
        text: "Your request is successfully approved  by the admin.",
      };
      sendMail(source, data, email);
    }

    const roleInfo = { role_id, id };
    await RoleService.Update(roleInfo, t);
    await t.commit();
    return user;
  } catch (error) {
    await t.rollback();
  }
};

const SendMailOnSingup = async (req) => {
  const { email, first_name, last_name } = req.body;
  const data = {
    email: email,
    name: `${first_name} ${last_name}`,
    title: "APPROVAL REQUEST",
    text: "Your request is currently being reviewed by the admin. Please wait until the approval process is completed",
  };
  try {
    sendMail(source, data, email);
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  register,
  getUserByEmail,
  assignEmployeeRole,
  assignAdminRole,
  getUserByCompanyId,
  update,
  get,
  getbyId,
  SendMailOnSingup,
};
