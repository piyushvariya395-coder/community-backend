const express = require('express');
const router = express.Router();
const utilsController = require('../controllers/utils.controller');

router.post('/extract-area', utilsController.extractArea);

module.exports = router;
