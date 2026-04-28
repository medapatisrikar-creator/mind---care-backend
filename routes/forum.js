const express = require('express');
const router = express.Router();
const ForumPost = require('../models/ForumPost');
const { protect } = require('../middleware/auth');

// @route   GET /api/forum
router.get('/', async (req, res) => {
    try {
        const posts = await ForumPost.find({}).sort({ createdAt: -1 });
        res.json({ posts });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/forum/:id
router.get('/:id', async (req, res) => {
    try {
        const post = await ForumPost.findById(req.params.id);
        if (post) res.json({ post });
        else res.status(404).json({ message: 'Post not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/forum
router.post('/', protect, async (req, res) => {
    try {
        const { title, content } = req.body;
        const post = await ForumPost.create({
            title, content, user: req.user._id, userName: req.user.name
        });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/forum/:id/comments
router.post('/:id/comments', protect, async (req, res) => {
    try {
        const { text } = req.body;
        const post = await ForumPost.findById(req.params.id);

        if (!post) return res.status(404).json({ message: 'Post not found' });

        post.comments.push({
            user: req.user._id,
            userName: req.user.name,
            text
        });

        await post.save();
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE /api/forum/:id
router.delete('/:id', protect, async (req, res) => {
    try {
        const post = await ForumPost.findById(req.params.id);

        if (!post) return res.status(404).json({ message: 'Post not found' });

        if (post.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await post.remove();
        res.json({ message: 'Post removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
