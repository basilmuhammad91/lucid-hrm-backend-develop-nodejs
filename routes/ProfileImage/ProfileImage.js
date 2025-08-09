const express = require('express');
const router = express.Router();
const imageController = require('../../controllers/ProfileImage/ProfileImage');

router.post('/', imageController.upload, imageController.uploadImage);
router.get('/', imageController.getProfileImage);
router.put('/update/:id', imageController.upload, imageController.updateProfileImage);
router.delete('/delete/:id', imageController.deleteProfileImage);

module.exports = router;