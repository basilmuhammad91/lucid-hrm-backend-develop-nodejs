const User = require("../../models/User");
const { transporter } = require("../../config/email.config");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const forgetLink = async (userInfo) => {
  const { email } = userInfo;
  try {
    const user = await User.findOne({ where: { email: email } });
    if (!user) {
      return false;
    }
    const id = user.dataValues.id;
    // token generate for reset password
    const token = jwt.sign({ id }, process.env.REFRESH_TOKEN_SECRET, {
      expiresIn: parseInt(process.env.EXPIREY_RESET_EMAIL),
    });

    const mailOptions = {
      from: process.env.EMAIL,
      to: email,
      subject: "Sending Email For password Reset",
      text: `This Link Valid For 10 MINUTES http://localhost:3000/forgetpass/${id}/${token}`,
    };
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return error;
      } else {
        return true;
      }
    });
    return true;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// VerifyUser for forget password time
const VerifyUser = async (resetData) => {
  const { token } = resetData;
  try {
    // const validuser = await UserSession.findOne({ id, verifytoken: token });
    const verifyToken = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    if (verifyToken) {
      return true;
    }
  } catch (error) {
    console.log("error");
    return await false;
  }
};

// change password
const ChangePassword = async (resetData, req) => {
  const { id, token } = resetData;

  try {
    const verifyToken = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    if (verifyToken) {
      const newpassword = await bcrypt.hash(req.newPassword, 10);
      await User.update(
        { password: newpassword },
        {
          where: { id: id },
        }
      );
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  forgetLink,
  VerifyUser,
  ChangePassword,
};
