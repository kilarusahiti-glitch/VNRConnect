const express =require('express');
const router = express.Router();
const {
  getPosts,
  getUserPosts,
  createPost,
  upvotePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getPosts).post(protect, createPost);
router.route('/user').get(protect, getUserPosts);
router.route('/:id/upvote').put(protect, upvotePost);

module.exports = router;
