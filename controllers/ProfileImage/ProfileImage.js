const responses = require("../../constants/responses");
const UploadImageService = require("../../services/ProfileImage/ProfileImage");
const multer = require("multer");
const path = require("path");

// POST Image
const uploadImage = async (req, res, next) => {
    let info = {
        id: req.body.id,
        image: req.file.buffer,
        name: req.file.originalname,
        userId: req.query.userId
    };
    // const {projectid}=req.query
    const data = await UploadImageService.uploadProfileImage(info);
    if (!data) {
        res.send(
            responses.genericResponse(500, false, null, {
                message: responses.USERS_NOT_FOUND,
            })
        );
    } else {
        res.send(
            responses.genericResponse(201, true, { data }, null, responses.UPLOAD_IMAGE)
        );
    }
};
// GET Image
const getProfileImage = async (req, res, next) => {
    let info = {
        userId: req.query.userId
    };
    try {
        const getImage = await UploadImageService.getProfileImage(info);
        res.send(responses.genericResponse(200, true, getImage, null, responses.UPLOAD_IMAGE));
    } catch (error) {
        res.send(responses.genericResponse(500, false, null, responses.FAILED));
    }
};

// Update Image
const updateProfileImage = async (req, res, next) => {
    try {
        const id = req.params.id;
        // const image_id =req.data.id;
        const data = req.file;
        // const image = req.file.buffer;
        // const name = req.file.originalname;
        const updateImage = await UploadImageService.updateImage({
            ...data,
            id: id,
        });
        if (!updateImage) {
            res.send(
                responses.genericResponse(500, false, null, errorResponses.FAILURE)
            );

            return;
        }
        res.send(
            responses.genericResponse(
                200,
                true,
                { updateImage },
                null,
                responses.SUCCESS_UPDATE
            )
        );
    } catch (error) {
        res.send(responses.genericResponse(500, false, null, error));
    }
};

// Delete Image

const deleteProfileImage = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleteImages = await UploadImageService.deleteImage(id);
        if (!deleteImages) {
            return res.send(
                responses.genericResponse(500, true, null, {
                    message: errorResponses.FAILURE,
                })
            );
        }
        return res.send(
            responses.genericResponse(
                200,
                true,
                { message: responses.SUCCESS_DELETE },
                null
            )
        );
    } catch (error) {
        return res.send(responses.genericResponse(500, false, null, error));
    }
};

const storage = multer.memoryStorage();
const upload = multer({ storage: storage }).single("image");

module.exports = {
    uploadImage,
    upload,
    getProfileImage,
    updateProfileImage,
    deleteProfileImage,
};
