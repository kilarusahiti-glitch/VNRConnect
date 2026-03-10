const Reply = require('../models/Reply');
const Post = require('../models/Post');

// @desc    Get replies for a post
// @route   GET /api/replies/:postId
// @access  Public
const getReplies = async (req, res) => {
  try {
    const replies = await Reply.find({ postId: req.params.postId }).sort({ createdAt: 1 });
    res.status(200).json(replies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's replies
// @route   GET /api/replies/user
// @access  Private
const getUserReplies = async (req, res) => {
  try {
    const replies = await Reply.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(replies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a reply to a post
// @route   POST /api/replies/:postId
// @access  Private
const createReply = async (req, res) => {
  try {
    if (!req.body.text) {
      return res.status(400).json({ message: 'Please add a text field' });
    }

    const postExists = await Post.findById(req.params.postId);

    if (!postExists) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const reply = await Reply.create({
      text: req.body.text,
      postId: req.params.postId,
      userId: req.user.id,
      username: req.user.username,
    });

    res.status(201).json(reply);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getReplies,
  getUserReplies,
  createReply,
};
