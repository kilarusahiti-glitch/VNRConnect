const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  username: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: [true, 'Please add text to your post'],
  },
  tags: {
    type: [String],
    default: [],
  },
  upvotes: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'User',
    default: [],
  },
},
{
  timestamps: true,
});

module.exports = mongoose.model('Post', postSchema);
