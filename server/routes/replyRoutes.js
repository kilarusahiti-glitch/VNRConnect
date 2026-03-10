const express = require('express');
const router = express.Router();
const {
  getReplies,
  getUserReplies,
  createReply,
} = require('../controllers/replyController');
const { protect } = require('../middleware/authMiddleware');

router.route('/user').get(protect, getUserReplies);
router.route('/:postId').get(getReplies).post(protect, createReply);

module.exports = router;
