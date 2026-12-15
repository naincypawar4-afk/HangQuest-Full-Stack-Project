🎮 HangQuest – Full Stack Hangman Game

About the Project

HangQuest is a full-stack Hangman game application developed using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.

Features

- User Registration and Login
- JWT Authentication
- Interactive Hangman Game
- Random Word Guessing
- Game Record Management
- Player Statistics
- Leaderboard System

Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- JWT Authentication

Project Structure

HangQuest/
│
├── middleware/
├── models/
├── pages/
├── routes/
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md

Installation and Setup

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Install dependencies

npm install

3. Configure environment variables

Create a ".env" file in the project root using ".env.example" as a reference.

Add your own MongoDB connection string and JWT secret.

4. Start MongoDB

Make sure your MongoDB database is running.

5. Start the application

node server.js

Security

- Environment variables are excluded from GitHub.
- ".env.example" provides the required configuration template.
- Sensitive credentials should never be uploaded.

Project Purpose

Developed as a full-stack web development project to demonstrate frontend development, backend APIs, database connectivity and authentication.
