const Content = require('../models/Content');

exports.saveContent = async (req, res) => {
    try {
        const { title, type, body, tags } = req.body;
        const newContent = new Content({
            title,
            type,
            body,
            tags
        });
        const saved = await newContent.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getLibrary = async (req, res) => {
    try {
        const library = await Content.find().sort({ createdAt: -1 });
        res.json(library);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteContent = async (req, res) => {
    try {
        await Content.findByIdAndDelete(req.params.id);
        res.json({ message: 'Content deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
