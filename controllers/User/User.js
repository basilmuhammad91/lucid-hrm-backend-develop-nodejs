const responses = require("../../constants/responses");
const errorResponses = require("../../constants/errorResponses");
const userService = require("../../services/User/User");

const get = async (req, res, next) => {
  try {
    const users = await userService.get(req.query);
    if (!users) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.USERS_NOT_FOUND,
        })
      );
      return;
    }
    res.send(
      responses.genericResponse(200, true, { users }, null, responses.SUCCESS)
    );
    return;
  } catch (error) {
    next(error);
  }
};
const register = async (req, res, next) => {
  try {
    const userInfo = req.body;
    const user = await userService.register(userInfo);

    if (!user) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: errorResponses.FAILURE,
        })
      );
      return;
    } else if (responses.EMAIL_ALREADY_EXISTS == user) {
      res.send(
        responses.genericResponse(500, false, null, {
          message: responses.EMAIL_ALREADY_EXISTS,
        })
      );

      return;
    }
    // send mail on singup
    if (req.body.status !== "Approved") {
      await userService.SendMailOnSingup(req);
    }

    res.send(
      responses.genericResponse(
        200,
        true,
        {
          message: responses.CLIENT_REGISTERED_SUCCESS,
        },
        null
      )
    );
  } catch (e) {
    next(e);
  }
};
const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userInfo = req.body;

    const user = await userService.update({ ...userInfo, id: id });
    if (!user) {
      res.send(
        responses.genericResponse(500, false, null, errorResponses.FAILURE)
      );
      return;
    }

    res.send(
      responses.genericResponse(
        200,
        true,
        { userInfo },
        null,
        responses.SUCCESS_UPDATE
      )
    );
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};
const getbyId = async (req, res, next) => {
  const { id } = req.params;
  try {
    const users = await userService.getbyId(id);
    res.send(responses.genericResponse(200, true, users, null));
  } catch (error) {
    res.send(responses.genericResponse(500, false, null, error));
  }
};

module.exports = {
  get,
  register,
  update,
  getbyId,
};
