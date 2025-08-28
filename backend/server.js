require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection using .env file
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL!');
});

// AI Chatbot Logic (Simple example)
const getChatbotResponse = (message) => {
  if (message.includes('hello')) return 'Hi there! How can I help you today?';
  if (message.includes('how are you')) return 'I am good, thanks for asking!';
  if (message.includes('bye')) return 'Goodbye! Have a great day!';
  return 'Sorry, I didn\'t understand that.';
};

// API Endpoint for chatbot
app.post('/chat', (req, res) => {
  const { message } = req.body;
  const response = getChatbotResponse(message);

  // Store conversation in the database
  db.query('INSERT INTO conversations (message, response) VALUES (?, ?)', [message, response], (err) => {
    if (err) throw err;
    console.log('Message stored in database');
  });

  // Send response to client
  res.json({ message: response });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
