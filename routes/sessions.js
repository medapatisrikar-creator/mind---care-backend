const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const User = require('../models/User');
const { protect, admin } = require('../middleware/auth');

// @route   POST /api/sessions
// Book a new session
router.post('/', protect, async (req, res) => {
    try {
        const { counselorId, date, time } = req.body;
        const counselor = await User.findById(counselorId);

        if (!counselor || counselor.role !== 'counselor') {
            return res.status(404).json({ message: 'Counselor not found' });
        }

        const session = await Session.create({
            student: req.user._id,
            studentName: req.user.name,
            counselor: counselor._id,
            counselorName: counselor.name,
            date,
            time,
            status: 'pending'
        });

        res.status(201).json(session);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/sessions/mine
// Get logged-in user's sessions
router.get('/mine', protect, async (req, res) => {
    try {
        const query = req.user.role === 'counselor'
            ? { counselor: req.user._id }
            : { student: req.user._id };

        const sessions = await Session.find(query).sort({ date: 1 });
        res.json({ sessions });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/sessions (Admin only)
router.get('/', protect, admin, async (req, res) => {
    try {
        const sessions = await Session.find({}).sort({ date: -1 });
        res.json({ sessions });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PATCH /api/sessions/:id/status (Admin/Counselor only)
router.patch('/:id/status', protect, async (req, res) => {
    try {
        const { status } = req.body;
        if (req.user.role === 'student') return res.status(403).json({ message: 'Not authorized' });

        const session = await Session.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (session) res.json(session);
        else res.status(404).json({ message: 'Session not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
