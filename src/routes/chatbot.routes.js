const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbot.controller');

// Optional: you can add authentication middleware here if you only want logged-in users to access the bot
// const authMiddleware = require('../middlewares/auth.middleware');
// router.use(authMiddleware);

router.post('/message', chatbotController.handleMessage);

module.exports = router;
