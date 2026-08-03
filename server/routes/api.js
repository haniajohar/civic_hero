const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Score = require('../models/Score');

// 1. Get or Create User Profile
router.post('/users', async (req, res) => {
    try {
        const { username, avatar, helper } = req.body;
        if (!username) {
            return res.status(400).json({ error: 'Username is required' });
        }
        
        let user = await User.findOne({ username });
        if (!user) {
            user = new User({
                username,
                avatar: avatar || 'sparky',
                helper: helper || 'dora'
            });
            await user.save();
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Save/Update User Profile Progress
router.put('/users/:username/progress', async (req, res) => {
    try {
        const { username } = req.params;
        const { avatar, helper, score, xp, titleLevel, completedLocations, levelStars } = req.body;
        
        const user = await User.findOneAndUpdate(
            { username },
            { 
                $set: { 
                    avatar, 
                    helper, 
                    score, 
                    xp, 
                    titleLevel, 
                    completedLocations, 
                    levelStars 
                } 
            },
            { new: true, runValidators: true }
        );
        
        if (!user) {
            return res.status(444).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Record a Level Score Card
router.post('/scores', async (req, res) => {
    try {
        const { username, level, completionTime, mistakes, stars, score } = req.body;
        if (!username || !level) {
            return res.status(400).json({ error: 'Username and level are required' });
        }
        
        const newScore = new Score({
            username,
            level,
            completionTime,
            mistakes,
            stars,
            score
        });
        
        await newScore.save();
        res.status(201).json(newScore);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Fetch Global High Scores Leaderboard
router.get('/scores/high-scores', async (req, res) => {
    try {
        const highScores = await Score.find()
            .sort({ score: -1, completionTime: 1 })
            .limit(10);
        res.status(200).json(highScores);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
