const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Session = require('../models/Session');
const Group = require('../models/Group');
const ForumPost = require('../models/ForumPost');
const { protect, admin } = require('../middleware/auth');

// Apply middleware to all routes
router.use(protect);
router.use(admin);

// @route   GET /api/admin/users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/admin/counselors
router.get('/counselors', async (req, res) => {
    try {
        const counselors = await User.find({ role: 'counselor' }).select('-password');
        res.json({ counselors });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT /api/admin/users/:id/role
router.put('/users/:id/role', async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findById(req.params.id);

        if (user) {
            user.role = role || user.role;
            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/admin/analytics
router.get('/analytics', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({});
        const totalSessions = await Session.countDocuments({});
        const totalGroups = await Group.countDocuments({});
        const totalPosts = await ForumPost.countDocuments({});

        const pendingSessions = await Session.countDocuments({ status: 'pending' });
        const approvedSessions = await Session.countDocuments({ status: 'approved' });
        const rejectedSessions = await Session.countDocuments({ status: 'rejected' });

        res.json({
            totalUsers, totalSessions, totalGroups, totalPosts,
            pendingSessions, approvedSessions, rejectedSessions,
            sessionsByMonth: [], // Mock or implement aggregation
            userGrowth: []      // Mock or implement aggregation
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
