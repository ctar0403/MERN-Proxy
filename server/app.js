require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('./passport/passport');
const passport = require('passport');
const configs = require('./configs');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(require('cors')());
app.use(require('morgan')('dev'));
app.use(passport.initialize());

// Connect to MongoDB - optional
if (configs.dbURL) {
  mongoose.connect(configs.dbURL);
  const db = mongoose.connection;
  db.on('error', console.error.bind(console, 'MongoDB connection error:'));
  db.once('open', () => {
    console.log('Connected to MongoDB');
  });
} else {
  console.log('MongoDB URL not configured - running in demo mode');
}

app.use('/auth', require('./routes/auth'));

// Serve React static files
app.use(express.static(path.join(__dirname, '../client/dist')));

// Catch-all route to serve index.html for React Router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
