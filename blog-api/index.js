const express = require('express');
const app = express();
// Load .env variables
const dotenv = require('dotenv').config();

// Fallback to 3000 if process.env.PORT is undefined
const port = process.env.PORT || 3000; 

const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

// Fallback to a local connection string if process.env.MONGO_URI is undefined
const URL = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog_db';

// Connect to MongoDB
mongoose.connect(URL)
  .then(() => console.log('Successfully initialized connection attempt...'))
  .catch(err => console.error('Connection error setup:', err));

const db = mongoose.connection;
db.on('error', (error) => console.error('Mongoose connection error:', error));
db.once('open', () => console.log('Connected to Database'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/a', (req, res) => {
  res.send('Hello World!!!!');
});

app.use('/auth', authRoutes);

// Basic error handler to catch forwarded errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ status: 'error', message: err.message });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});