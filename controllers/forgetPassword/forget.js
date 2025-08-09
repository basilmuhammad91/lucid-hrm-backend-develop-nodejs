const responses = require("../../constants/responses");
const forgetPassowrdService = require("../../services/forgetPassoword/forget");

const SendRestLink = async (req, res) => {
  try {
    const forgetEmail = await forgetPassowrdService.forgetLink(
      req.body,
      req,
      res
    );
    if (forgetEmail) {
      res.send(
        responses.genericResponse(
          201,
          true,
          null,
          null,
          responses.FORGET_EMAIL_SUCCESS
        )
      );
    } else {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.USERS_NOT_FOUND,
        })
      );
    }
  } catch (error) {
    return responses.genericResponse(401, false, null, {
      message: responses.FAILED,
    });
  }
};
const VerifyUserBeforeReset = async (req, res) => {
  try {
    const verify = await forgetPassowrdService.VerifyUser(req.params);
    if (!verify) {
      res.send(responses.genericResponse(201, true, null, { verify }));
    } else {
      responses.genericResponse(401, false, null, {
        message: responses.USERS_NOT_FOUND,
      });
    }
  } catch (error) {
    return responses.genericResponse(401, false, null, {
      message: responses.FAILED,
    });
  }
};
const NewPassword = async (req, res) => {
  try {
    const pass = await forgetPassowrdService.ChangePassword(
      req.params,
      req.body
    );
    if (!pass) {
      res.send(
        responses.genericResponse(401, false, {}, true, {
          message: responses.TOKEN_EXPIRED,
        })
      );
    }
    res.send(
      responses.genericResponse(201, true, null, false, {
        message: responses.PASSWORD_UPDATED,
      })
    );
  } catch (error) {
    return responses.genericResponse(500, false, {}, null, {
      message: responses.FAILED,
    });
  }
};

module.exports = { SendRestLink, VerifyUserBeforeReset, NewPassword };
