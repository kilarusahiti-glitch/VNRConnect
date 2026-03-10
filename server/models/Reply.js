const mongoose = require('mongoose');

const replySchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Post',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  username: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: [true, 'Please add some text'],
  },
},
{
  timestamps: true,
});

module.exports = mongoose.model('Reply', replySchema);
