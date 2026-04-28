const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String },
    text: { type: String, required: true }
}, { timestamps: true });

const forumPostSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String },
    title: { type: String, required: true },
    content: { type: String, required: true },
    comments: [commentSchema]
}, { timestamps: true });

module.exports = mongoose.model('ForumPost', forumPostSchema);
