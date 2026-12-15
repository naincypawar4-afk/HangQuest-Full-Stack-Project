const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Game = require('../models/Game');
const { protect, optionalAuth } = require('../middleware/auth');

// Word banks by difficulty (used as fallback if API fails)
const wordBanks = {
  easy: [
    { word: 'BALL', category: 'Sports', question: 'What round object is used in many games?' },
    { word: 'DOG', category: 'Animals', question: 'What animal is known as man\'s best friend?' },
    { word: 'SUN', category: 'Nature', question: 'What is the star at the center of our solar system?' },
    { word: 'TREE', category: 'Nature', question: 'What has roots, a trunk, and leaves?' },
    { word: 'BREAD', category: 'Food', question: 'What baked food is used for sandwiches?' },
    { word: 'PIZZA', category: 'Food', question: 'What is a popular Italian dish made with dough and toppings?' },
    { word: 'JUICE', category: 'Drinks', question: 'What is a liquid extracted from fruits?' },
    { word: 'RAIN', category: 'Nature', question: 'What do we call water falling from clouds?' },
    { word: 'CAKE', category: 'Food', question: 'What sweet dessert is typically eaten for celebrations?' },
    { word: 'EAGLE', category: 'Birds', question: 'What bird of prey is known for its keen eyesight?' },
    { word: 'MOON', category: 'Space', question: 'What is Earth\'s natural satellite called?' },
    { word: 'FIRE', category: 'Nature', question: 'What is hot, gives light, and can burn?' },
    { word: 'RICE', category: 'Food', question: 'What is a staple food grain of India?' },
    { word: 'ROSE', category: 'Nature', question: 'What is a popular flower with thorns?' },
    { word: 'FROG', category: 'Animals', question: 'What amphibian jumps and lives near water?' },
    { word: 'BEACH', category: 'Places', question: 'Where do people enjoy sand and sea?' },
    { word: 'CANDLE', category: 'Objects', question: 'What is a portable light source made of wax?' },
    { word: 'PAPAYA', category: 'Fruits', question: 'What tropical fruit has black seeds inside?' },
    { word: 'BURGER', category: 'Food', question: 'What is a popular fast food item has buns and a patty?' },
    { word: 'CHESS', category: 'Games', question: 'What is a strategy board game played between two players?' },
    { word: 'LUDO', category: 'Games', question: 'Which board game uses colored tokens and a dice?' },
    { word: 'SPRING', category: 'Seasons', question: 'Which season is known for blooming flowers?' },
    { word: 'RAINBOW', category: 'Nature', question: 'What is a meteorological phenomenon that occurs when sunlight is refracted and dispersed through water droplets in the air?' },
    { word: 'THUNDER', category: 'Nature', question: 'What loud sound comes during storms?' },
    { word: 'VALLEY', category: 'Places', question: 'What is a low area between hills or mountains?' },
    { word: 'COMET', category: 'Space', question: 'What is a celestial body that orbits the Sun and has a tail?' },
    { word: 'INTERNET', category: 'Technology', question: 'What global network connects computers worldwide?' },
    { word: 'CODING', category: 'Technology', question: 'What is the process of writing computer programs?' },
    { word: 'PASSWORD', category: 'Technology', question: 'What is a secret code used to gain access to a computer system?' }

  ],
  medium: [
    { word: 'PYTHON', category: 'Programming', question: 'Which popular programming language is named after a snake?' },
    { word: 'JAVASCRIPT', category: 'Programming', question: 'Which language powers the interactive elements of the web?' },
    { word: 'CASTLE', category: 'Places', question: 'What is a medieval fortress often inhabited by royalty?' },
    { word: 'ALGORITHM', category: 'Programming', question: 'What is a step-by-step problem-solving method in computing?' },
    { word: 'DATABASE', category: 'Technology', question: 'What is a structured collection of data stored electronically?' },
    { word: 'BRIDGE', category: 'Structures', question: 'What structure connects two sides over water or a valley?' },
    { word: 'MIRROR', category: 'Objects', question: 'What object reflects your image?' },
    { word: 'DRAGON', category: 'Mythology', question: 'What is a mythical fire-breathing beast?' },
    { word: 'PIRATE', category: 'History', question: 'What do we call a sea robber, often depicted with an eye patch?' },
    { word: 'ROCKET', category: 'Space', question: 'What kind of spacecraft launches into space?' },
    { word: 'WIZARD', category: 'Mythology', question: 'What do you call a male practitioner of magic?' },
    { word: 'SAFARI', category: 'Travel', question: 'What is a wildlife tour in Africa called?' },
    { word: 'NINJA', category: 'History', question: 'What is the term for a Japanese stealth warrior?' },
    { word: 'COMPILER', category: 'Programming', question: 'What is a program that translates code from one programming language to another?' },
    { word: 'PHOENIX', category: 'Mythology', question: 'What is a mythical bird that is reborn from its own ashes?' },
    { word: 'ROUTER', category: 'Technology', question: 'What device connects multiple networks and forwards data packets?' },
    { word: 'FIREWALL', category: 'Cybersecurity', question: 'What is a security system that monitors and controls incoming and outgoing network traffic?' },
    { word: 'VOLCANO', category: 'Geography', question: 'What is a mountain that has erupted in the past and may erupt again?' },
    { word: 'EARTHSHAKE', category: 'Nature', question: 'What is a sudden, violent shaking of the ground?' },
    { word: 'TUNNEL', category: 'Structures', question: 'What is an underground passageway?' },
    { word: 'SKELETON', category: 'Biology', question: 'What is the internal framework of bones in a human or animal?' },
    { word: 'ECLIPSE', category: 'Space', question: 'What is the event called when one celestial body moves into the shadow of another?' },
    { word: 'HYPERLINK', category: 'Technology', question: 'What is a reference in a digital document that leads to another location or file?' },
    { word: 'ENIGMA', category: 'Mystery', question: 'What term describes something that is mysterious or difficult to understand?' },
    { word: 'GLACIER', category: 'Nature', question: 'What is a large mass of ice that moves slowly down a mountainside or valley?' },
    { word: 'DINOSAUR', category: 'History', question: 'What giant reptile lived during the Mesozoic Era?' },
    { word: 'KANGAROO', category: 'Animals', question: 'What marsupial jumps and lives in Australia?' },
    { word: 'CROCODILE', category: 'Animals', question: 'What large aquatic reptile has a long snout and powerful jaws?' },
    { word: 'GYMNASTICS', category: 'Sports', question: 'What sport involves physical exercises and routines on apparatus?' },
    { word: 'MUSEUM', category: 'Places', question: 'What is a building where objects of historical, scientific, or artistic interest are displayed?' },
    { word: 'EVAPORATION', category: 'Science', question: 'What is the process of water turning into vapor called?' },
    { word: 'ALGEBRA', category: 'Math', question: 'What is the branch of mathematics that deals with symbols and the rules for manipulating those symbols?' },
    { word: 'SUBMARINE', category: 'Transportation', question: 'What underwater vehicle is used for military or research purposes?' },
  ],
  hard: [
    { word: 'RECURSION', category: 'Programming', question: 'What programming technique involves a function calling itself?' },
    { word: 'POLYMORPHISM', category: 'Programming', question: 'Which OOP concept allows methods to behave differently based on objects?' },
    { word: 'LABYRINTH', category: 'Places', question: 'What is a complex maze with many confusing paths called?' },
    { word: 'METAMORPHOSIS', category: 'Science', question: 'What is the process of a caterpillar becoming a butterfly called?' },
    { word: 'CATASTROPHE', category: 'Events', question: 'What do you call a sudden disaster or calamity?' },
    { word: 'CONSTELLATION', category: 'Space', question: 'What is a recognized pattern of stars in the sky?' },
    { word: 'ENCYCLOPEDIA', category: 'Knowledge', question: 'What is a comprehensive reference book or set of books called?' },
    { word: 'REVOLUTIONARY', category: 'History', question: 'What term describes someone or something bringing radical change?' },
    { word: 'XYLOPHONE', category: 'Music', question: 'What percussion instrument consists of wooden bars struck by mallets?' },
    { word: 'BUREAUCRACY', category: 'Politics', question: 'What is a complex system of government or corporate rules called?' },
    { word: 'ARCHAEOLOGY', category: 'Science', question: 'What is the study of ancient human history and prehistory?' },
    { word: 'HIPPOPOTAMUS', category: 'Animals', question: 'What is a large, mostly herbivorous, African river animal?' },
    { word: 'ELECTROMAGNETIC', category: 'Science', question: 'What type of radiation includes visible light and radio waves?' },
    { word: 'PARLIAMENTARY', category: 'Politics', question: 'What term relates to a legislative body of government?' },
    { word: 'CHRYSANTHEMUM', category: 'Nature', question: 'What is a decorative flowering plant often associated with autumn?' },
    { word: 'INHERITANCE', category: 'Programming', question: 'Which OOP feature allows one class to acquire properties of another?' },
    { word: 'ENCRYPTION', category: 'Cybersecurity', question: 'What is the process of converting information into a code to prevent unauthorized access?' },
    { word: 'PHISHING', category: 'Cybersecurity', question: 'What is the fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity?' },
    { word: 'CRYPTOGRAPHY', category: 'Cybersecurity', question: 'What is the study of encoding and decoding information?' },
    { word: 'THERMODYNAMICS', category: 'Science', question: 'What is the branch of physics that deals with heat and temperature and their relationship to energy and work?' },
    { word: 'ACCELERATION', category: 'Science', question: 'What is the rate of change of velocity called?' },
    { word: 'EVOLUTION', category: 'Biology', question: 'What is the process of natural selection and change in living organisms?' },
    { word: 'BIODIVERSITY', category: 'Animals', question: 'What is the variety of life in a particular habitat or ecosystem?' },
    { word: 'COLONIZATION', category: 'History', question: 'What process establishes control over a foreign territory?' },
    { word: 'DIPLOMACY', category: 'Politics', question: 'What is the practice of conducting negotiations between nations?' },
    { word: 'GLOBALIZATION', category: 'Economics', question: 'What is the process of increasing global interconnectedness and integration?' },
    { word: 'PROBABILITY', category: 'Maths', question: 'What is the likelihood of an event occurring?' },
    { word: 'ATMOSPHERE', category: 'Science', question: 'What is the layer of gases surrounding the Earth?' },
    { word: 'AUTOMATION', category: 'Technology', question: 'What is the use of technology to perform tasks with minimal human intervention?' },
    { word: 'ARTIFICIALINTELLIGENCE', category: 'Technology', question: 'What is the simulation of human intelligence in machines?' },
    { word: 'GENETICS', category: 'Biology', question: 'What branch of biology studies heredity and variation?' },
    { word: 'ANESTHESIA', category: 'Medicine', question: 'What is the temporary loss of sensation or consciousness induced for medical purposes?' },
    { word: 'ANTIBIOTICS', category: 'Medicine', question: 'What medicine are used to fight bacterial infections?' },
    { word: 'REFRACTION', category: 'Science', question: 'What is the bending of light as it passes from one medium to another?' },
    { word: 'PSYCHOLOGY', category: 'Education', question: 'What is the study of the human mind and behavior?' },
    { word: 'URBANIZATION', category: 'Geography', question: 'What is the process of settling in cities?' },
    { word: 'CARTOGRAPHY', category: 'Geography', question: 'What is the study of map-making?' },
  ]
};

// @route   GET /api/game/word
router.get('/word', optionalAuth, async (req, res) => {
  try {
    const difficulty = req.query.difficulty || 'medium';
    const bank = wordBanks[difficulty] || wordBanks.medium;
    const randomWord = bank[Math.floor(Math.random() * bank.length)];

    res.json({
      success: true,
      word: randomWord.word,
      category: randomWord.category,
      question: randomWord.question || randomWord.hint,
      difficulty
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching word' });
  }
});

// @route   POST /api/game/save
router.post('/save', optionalAuth, async (req, res) => {
  try {
    const { word, category, difficulty, won, score, wrongGuesses, timeTaken, hintsUsed, guestName } = req.body;

    const isGuest = !req.user;
    const username = req.user ? req.user.username : (guestName || 'Guest');

    // Calculate score
    const difficultyMultiplier = { easy: 1, medium: 1.5, hard: 2.5 };
    const multiplier = difficultyMultiplier[difficulty] || 1;
    const baseScore = won ? Math.max(0, (6 - wrongGuesses) * 100 * multiplier) : 0;
    const timeBonus = won ? Math.max(0, Math.floor((120 - timeTaken) * 2 * multiplier)) : 0;
    const hintPenalty = hintsUsed * 50;
    const finalScore = Math.floor(Math.max(0, baseScore + timeBonus - hintPenalty));

    const game = await Game.create({
      userId: req.user ? req.user._id : null,
      username,
      isGuest,
      word,
      category,
      difficulty,
      won,
      score: finalScore,
      wrongGuesses,
      timeBonus,
      timeTaken,
      hintsUsed
    });

    // Update user stats if logged in
    if (req.user) {
      const user = await User.findById(req.user._id);
      user.stats.totalGames += 1;
      user.stats.totalScore += finalScore;

      if (won) {
        user.stats.wins += 1;
        user.stats.currentStreak += 1;
        if (user.stats.currentStreak > user.stats.bestStreak) {
          user.stats.bestStreak = user.stats.currentStreak;
        }
        if (finalScore > user.stats.bestScore) {
          user.stats.bestScore = finalScore;
        }
        user.stats[`${difficulty}Wins`] = (user.stats[`${difficulty}Wins`] || 0) + 1;
      } else {
        user.stats.losses += 1;
        user.stats.currentStreak = 0;
      }

      await user.save();
    }

    res.json({ success: true, score: finalScore, game });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error saving game: ' + err.message });
  }
});

// @route   GET /api/game/stats
router.get('/stats', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const recentGames = await Game.find({ userId: req.user._id })
      .sort({ playedAt: -1 })
      .limit(10);

    res.json({
      success: true,
      stats: user.stats,
      recentGames
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching stats' });
  }
});

module.exports = router;
