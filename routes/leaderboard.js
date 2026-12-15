const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Game = require('../models/Game');

// @route   GET /api/leaderboard/global
router.get('/global', async (req, res) => {
  try {
    const users = await User.find()
      .sort({ 'stats.totalScore': -1 })
      .limit(10);
      
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      totalScore: user.stats.totalScore,
      wins: user.stats.wins,
      losses: user.stats.losses,
      winRate: user.stats.totalGames > 0 
        ? Math.round((user.stats.wins / user.stats.totalGames) * 100) 
        : 0,
      bestStreak: user.stats.bestStreak
    }));

    res.json({ success: true, leaderboard });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching leaderboard' });
  }
});

// @route   GET /api/leaderboard/recent
router.get('/recent', async (req, res) => {
  try {
    const recent = await Game.find({ won: true })
      .sort({ playedAt: -1 })
      .limit(20)
      .select('username isGuest score word difficulty category timeTaken wrongGuesses playedAt');

    res.json({ success: true, recent });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching recent games' });
  }
});

module.exports = router;
