const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    avatar: {
        type: String,
        default: 'sparky'
    },
    helper: {
        type: String,
        default: 'dora'
    },
    score: {
        type: Number,
        default: 0
    },
    xp: {
        type: Number,
        default: 0
    },
    titleLevel: {
        type: Number,
        default: 1
    },
    completedLocations: {
        level1: { type: Boolean, default: false },
        level2: { type: Boolean, default: false },
        level3: { type: Boolean, default: false },
        level4: { type: Boolean, default: false },
        level5: { type: Boolean, default: false },
        level6: { type: Boolean, default: false },
        level7: { type: Boolean, default: false },
        level8: { type: Boolean, default: false },
        level9: { type: Boolean, default: false }
    },
    levelStars: {
        level1: { type: Number, default: 0 },
        level2: { type: Number, default: 0 },
        level3: { type: Number, default: 0 },
        level4: { type: Number, default: 0 },
        level5: { type: Number, default: 0 },
        level6: { type: Number, default: 0 },
        level7: { type: Number, default: 0 },
        level8: { type: Number, default: 0 },
        level9: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', UserSchema);
