const responses = require("../../constants/responses");
const roleServices = require("../../services/Roles/Role");
const errorResponses=require('../../constants/errorResponses')
const Create = async (req, res, next) => {
    try {
        const roleInfo = req.body;
        const Role = await roleServices.Create(roleInfo);
        if (!Role) {
            return res.send(
                responses.genericResponse(500, true, null, {
                    message: errorResponses.FAILURE,
                })
            );
        }
        return await res.send(responses.genericResponse(200, true, Role, null));
    } catch (error) {
        res.send(responses.genericResponse(500, false, null, error));
    }

};
const Get = async (req, res, next) => {
    try {
        const users = await roleServices.Get();
        if (!users) {
            res.send(
                responses.genericResponse(500, false, null, {
                    message: responses.USERS_NOT_FOUND,
                })
            );
            return;
        }
        res.send(responses.genericResponse(200, true, { users }, null));
        return;
    } catch (error) {
        next(error);
    }
};

module.exports = {
    Get,
    Create
}