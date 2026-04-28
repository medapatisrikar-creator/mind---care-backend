const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/resources
router.get('/', async (req, res) => {
    try {
        const { category } = req.query;
        let query = {};
        if (category && category !== 'All') {
            query.category = category;
        }
        const resources = await Resource.find(query).populate('createdBy', 'name');
        res.json({ resources });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/resources/:id
router.get('/:id', async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id).populate('createdBy', 'name');
        if (resource) res.json({ resource });
        else res.status(404).json({ message: 'Resource not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/resources (Admin only)
router.post('/', protect, admin, async (req, res) => {
    try {
        const { title, category, description, fileUrl } = req.body;
        const resource = await Resource.create({
            title, category, description, fileUrl, createdBy: req.user._id
        });
        res.status(201).json(resource);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT /api/resources/:id (Admin only)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (resource) res.json(resource);
        else res.status(404).json({ message: 'Resource not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE /api/resources/:id (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);
        if (resource) res.json({ message: 'Resource removed' });
        else res.status(404).json({ message: 'Resource not found' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
