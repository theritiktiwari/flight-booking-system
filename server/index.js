const express = require('express');
const connectDB = require('./config/connectDB');
const dotenv = require('dotenv');
dotenv.config();
const app = express();

const port = process.env.PORT || 5000;
connectDB();

app.get('/', (req, res) => {
    res.send('Aviation Management System');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}...`);
});

module.exports = app;