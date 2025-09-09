const express = require('express');
const firmController = require('../controllers/firmController');
const verifyToken = require('../middlewares/verifyToken');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.post('/add-firm', verifyToken, upload.single('image'), firmController.addFirm);

router.delete('/:firmId', firmController.deleteFirmById);

module.exports = router;
