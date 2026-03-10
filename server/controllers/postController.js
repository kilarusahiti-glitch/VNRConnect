const Post = require('../models/Post');
const Reply = require('../models/Reply');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's posts
// @route   GET /api/posts/user
// @access  Private
const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    if (!req.body.text) {
      return res.status(400).json({ message: 'Please add a text field' });
    }

    const post = await Post.create({
      text: req.body.text,
      tags: req.body.tags || [],
      userId: req.user.id,
      username: req.user.username,
      role: req.user.role,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upvote a post
// @route   PUT /api/posts/:id/upvote
// @access  Private
const upvotePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if post is already upvoted by this user
    if (post.upvotes.includes(req.user.id)) {
      // Remove upvote
      post.upvotes = post.upvotes.filter((id) => id.toString() !== req.user.id.toString());
    } else {
      // Add upvote
      post.upvotes.push(req.user.id);
    }

    await post.save();
    
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPosts,
  getUserPosts,
  createPost,
  upvotePost,
};
