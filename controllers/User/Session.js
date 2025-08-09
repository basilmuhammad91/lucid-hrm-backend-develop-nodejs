const userSessionService = require("../../services/User/Session");
const roleService = require("../../services/Roles/Role");
const responses = require("../../constants/responses");
const errorResponses = require("../../constants/errorResponses");
const jwt = require("jsonwebtoken");
const {
  getJwt,
  getRefreshToken,
  COOKIE_OPTIONS,
} = require("../../utils/auth.js");

const login = async (req, res, next) => {
  try {
    // Remove users password from memory
    req.user.password = undefined;
    const jwtToken = getJwt({
      email: req.user.email,
      rememberMe: req.body.rememberMe,
      company_id: req.user.company_id,
    });
    const refreshToken = getRefreshToken({
      id: req.user.id,
      email: req.user.email,
    });
    const sessionCreationMessage = await userSessionService.createUserSession(
      req.user.id,
      refreshToken,
      req.body.rememberMe
    );

    if (sessionCreationMessage !== responses.LOGIN_SUCCESS) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: errorResponses.FAILURE,
        })
      );
      return;
    }
    const role = req.user.dataValues.roles.map((role) => role.id)[0];
    const { roles, ...userData } = req.user.dataValues;
    const user_roles = await roleService.GetByid(role);
    res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);
    res.send(
      responses.genericResponse(
        200,
        true,
        {
          jwtToken: jwtToken,
          user: { ...userData, roles: user_roles, rememberMe: req.body.rememberMe },
        },
        null,
        responses.LOGIN_SUCCESS
      )
    );
    return;
  } catch (error) {
    next(error);
  }
};
const loginFailed = (req, res, next) => {
  res.send(
    responses.genericResponse(401, false, null, {
      message: errorResponses.INVALID_CREDENTIALS,
    })
  );
  return;
};
module.exports = {
  login,
  loginFailed,
};
