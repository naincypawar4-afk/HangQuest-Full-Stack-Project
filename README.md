# ⚔ HangQuest – Full Stack Hangman Game

A dark-themed, full-stack Hangman game built with **Node.js, Express, MongoDB, HTML, CSS, and JavaScript**.

---

## 📁 Project Structure

```
hangman/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with stats
│   │   └── Game.js          # Game record schema
│   ├── routes/
│   │   ├── auth.js          # Login / Register APIs
│   │   ├── game.js          # Game word & save APIs
│   │   └── leaderboard.js   # Leaderboard APIs
│   ├── middleware/
│   │   └── auth.js          # JWT authentication
│   ├── server.js            # Main Express server
│   ├── .env                 # Environment variables
│   └── package.json
└── frontend/
    └── pages/
        ├── login.html       # Login / Register page
        ├── game.html        # Main game page
        └── leaderboard.html # Leaderboard page
```

---

## 🚀 Setup Instructions

### Step 1: Install MongoDB
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **Mac**: `brew install mongodb-community`
- Start MongoDB: `mongod` or as a service

### Step 2: Install Node.js
- Download from https://nodejs.org (LTS version)

### Step 3: Setup the Backend
```bash
cd hangman/backend
npm install
```

### Step 4: Configure Environment (optional)
Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hangman_game
JWT_SECRET=your_secret_key_here
```

### Step 5: Start the Server
```bash
cd hangman/backend
npm start
# OR for development with auto-restart:
npm run dev
```

### Step 6: Open the Game
Open your browser and go to: **http://localhost:5000**

---

## 🎮 Features

| Feature | Details |
|---------|---------|
| 🔐 Authentication | Register/Login with JWT tokens |
| 👤 Guest Mode | Play without account |
| ⚔ Difficulty Levels | Easy / Medium / Hard |
| 💀 6 Lives | Animated hangman drawing |
| ⏱ Timer | Score bonus for fast wins |
| 💡 Hints | -50 pts penalty |
| 🏆 Leaderboard | Global rankings + recent wins |
| 📊 Stats | Wins, losses, streaks tracked |
| 🎯 Score System | Based on difficulty + speed |
| ⌨ Keyboard Input | Click OR type on keyboard |
| 🎊 Confetti | Win celebrations |
| 📱 Responsive | Works on mobile |

---

## 🔑 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get profile |
| GET | /api/game/word?difficulty=medium | Get random word |
| POST | /api/game/save | Save game result |
| GET | /api/game/stats | User game history |
| GET | /api/leaderboard/global | Top players |
| GET | /api/leaderboard/recent | Recent wins |

---

## 🎯 Score Calculation

```
Base Score  = (6 - wrongGuesses) × 100 × difficultyMultiplier
Time Bonus  = max(0, (120 - timeTaken) × 2 × multiplier)
Hint Penalty = hintsUsed × 50
Final Score = Base + TimeBonus - Penalty

Difficulty Multipliers:
- Easy: ×1.0
- Medium: ×1.5
- Hard: ×2.5
```

---

## 💻 Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (JSON Web Tokens) + bcrypt
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Fonts**: Google Fonts (Cinzel Decorative, Crimson Pro, JetBrains Mono)

---

## 🛠 Troubleshooting

**"Cannot connect to server"** → Make sure `npm start` is running in the backend folder

**"MongoDB connection error"** → Make sure MongoDB is installed and running

**Blank page** → Check browser console (F12) for errors

---

Made for Final Year Project 🎓
