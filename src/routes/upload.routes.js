const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/upload.controller');
const upload = require('../middlewares/upload.middleware');

// Upload single file
router.post('/:entity/single', upload.single('file'), uploadController.uploadFile);

// Upload multiple files
router.post('/:entity/multiple', upload.array('files', 10), uploadController.uploadFile);

module.exports = router;
