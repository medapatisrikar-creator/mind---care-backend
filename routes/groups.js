const express = require('express');
const router = express.Router();
const Group = require('../models/Group');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/groups
router.get('/', async (req, res) => {
    try {
        const groups = await Group.find({}).populate('members', 'name');
        res.json({ groups });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/groups
router.post('/', protect, admin, async (req, res) => {
    try {
        const { name, description } = req.body;
        const group = await Group.create({ name, description });
        res.status(201).json(group);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/groups/:id/join
router.post('/:id/join', protect, async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);
        if (!group) return res.status(404).json({ message: 'Group not found' });

        if (group.members.includes(req.user._id)) {
            return res.status(400).json({ message: 'Already a member' });
        }

        group.members.push(req.user._id);
        await group.save();
        res.json(group);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/groups/:id/leave
router.post('/:id/leave', protect, async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);
        if (!group) return res.status(404).json({ message: 'Group not found' });

        group.members = group.members.filter(m => m.toString() !== req.user._id.toString());
        await group.save();
        res.json({ message: 'Left group successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE /api/groups/:id
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const group = await Group.findByIdAndDelete(req.params.id);
        if (group) res.json({ message: 'Group deleted' });
        else res.status(404).json({ message: 'Group not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
