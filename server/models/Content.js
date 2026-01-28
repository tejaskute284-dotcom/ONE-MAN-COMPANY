const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true, // e.g., 'pitch_deck', 'blog', 'email'
    },
    body: {
        type: String,
        required: true, // HTML or Markdown content
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional for now if no auth enforcement
    },
    tags: [String]
}, {
    timestamps: true,
});

module.exports = mongoose.model('Content', contentSchema);
