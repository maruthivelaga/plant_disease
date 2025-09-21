const express = require('express');
const router = express.Router();
const { sendMessage, getChatHistory } = require('../controllers/chatController');
const { auth } = require('../middleware/auth');

// @route   POST /api/chat/message
// @desc    Send chat message
// @access  Private
router.post('/message', auth, sendMessage);

// @route   GET /api/chat/history
// @desc    Get chat history
// @access  Private
router.get('/history', auth, getChatHistory);

module.exports = router;
