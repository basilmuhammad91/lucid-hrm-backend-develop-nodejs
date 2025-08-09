const User = require("../../models/User");
const UserSession = require("../../models/UserSession");
const { Op } = require("sequelize");
const errorResponses = require("../../constants/errorResponses");
const responses = require("../../constants/responses");

const createUserSession = async (userId, refreshToken, rememberMe) => {
  try {
    const session = await UserSession.create({
      refreshToken: refreshToken,
      userId: userId,
      rememberMe: !!rememberMe,
    });

    if (!session) {
      return errorResponses.FAILURE;
    }

    return responses.LOGIN_SUCCESS;
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  createUserSession,
};
