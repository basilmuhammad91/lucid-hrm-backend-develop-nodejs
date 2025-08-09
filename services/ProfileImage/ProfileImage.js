const sequelize = require("../../config/db.config");
const Image = require("../../models/Image");
const drive = require("../../config/image.config");
const fs = require("fs");
const path = require("path");
const stream = require("stream");

//  UPLOAD Image
const uploadProfileImage = async (userInfo) => {
    const { id, name, image, userId } = userInfo;
    const bufferStream = new stream.PassThrough();
    try {
        const fileMetadata = {
            name: name,
            mimeType: "image/jpeg",
        };

        let media = {
            mimeType: "image/jpeg",
            body: bufferStream.end(image),
        };
        const uploadedFile = await drive.files.create({
            resource: fileMetadata,
            media: media,
            fields: "id",
        });
        let googleImageId = uploadedFile.data.id;
        await drive.permissions.create({
            fileId: googleImageId,
            requestBody: {
                role: "reader",
                type: "anyone",
            },
        });

        const result = await drive.files.get({
            fileId: googleImageId,
            fields: "webViewLink, webContentLink",
        });

        // let googleViewImageLink = result.data.webViewLink;
        let googleDownloadImageLink = result.data.webContentLink;

        // store local database table
        const request = await Image.create({
            id: id,
            userId: userId,
            image_id: uploadedFile.data.id,
            image_name: name,
            //   image_view_link: googleViewImageLink,
            image_view_link: `https://drive.google.com/uc?id=${uploadedFile.data.id}`,
            image_download_link: googleDownloadImageLink,
        });

        return request;
    } catch (error) {
        console.error(error);
        return false;
    }
};

// GET Image
const getProfileImage = async (info) => {
    const { userId } = info;
    try {
        const profileImage = await Image.findOne({
            where: { userId: userId },
        });
        if (profileImage && profileImage.dataValues) {
            return profileImage.dataValues;
        }
        return false;
    } catch (error) {
        console.error(error);
    }
};

//  Update Image
const updateImage = async (userInfo) => {
    const { id, originalname, buffer } = userInfo;
    const profileImage = await Image.findOne({
        where: { id: id },
    });
    const { image_id } = profileImage;
    const bufferStream = new stream.PassThrough();
    const fileId = image_id;

    // Retrieve the file metadata
    // const file = await drive.files.get({ fileId, fields: "*" });

    const fileMetadata = {
        name: originalname,
        mimeType: "image/jpeg",
    };

    let media = {
        mimeType: "image/jpeg",
        body: bufferStream.end(buffer),
    };

    // Upload the changes
    const updatedFile = await drive.files.update({
        fileId,
        resource: fileMetadata,
        media: media,
        fields: "id",
    });
    // let googleImageId = updatedFile.data.id;

    // const result = await drive.files.get({
    //     fileId: googleImageId,
    //     fields: "webViewLink, webContentLink",
    // });
    // let googleDownloadImageLink = result.data.webContentLink;
    const t = await sequelize.transaction();
    try {
        const userImage = await Image.update(
            {
                image_id: updatedFile.data.id,
                image_name: originalname,
                //     image_view_link: `https://drive.google.com/uc?id=${googleImageId}`,
                //     image_download_link: googleDownloadImageLink,
            },
            {
                where: {
                    id: id,
                },
            },
            { transaction: t }
        );
        if (!userImage[0]) {
            return false;
        }
        await t.commit();
        return profileImage;
    } catch (error) {
        await t.rollback();
        console.log(error, "error");
    }
};

// Delete Image

const deleteImage = async (id) => {
    try {
        const profileImage = await Image.findOne({
            where: { id: id },
        });
        const { image_id } = profileImage;
        const fileId = image_id;

        const destroyImage = await Image.destroy({ where: { id: id } });
        // Delete the changes
        await drive.files.delete({
            fileId,
        });

        if (!destroyImage) {
            return false;
        }
        return profileImage;
    } catch (error) {
        return false;
    }
};

module.exports = {
    uploadProfileImage,
    getProfileImage,
    updateImage,
    deleteImage,
};
