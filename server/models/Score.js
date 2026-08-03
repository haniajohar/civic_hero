const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    level: {
        type: String,
        required: true
    },
    completionTime: {
        type: Number,
        required: true
    },
    mistakes: {
        type: Number,
        required: true
    },
    stars: {
        type: Number,
        required: true
    },
    score: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Score', ScoreSchema);
