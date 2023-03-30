const express = require('express');
const cors = require("cors");
const dotenv = require('dotenv');
const connectDB = require('./config/connectDB');

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT || 5000;
connectDB();

app.get('/', (req, res) => {
    res.set('Access-Control-Allow-Origin', 'http://localhost:3000', 'http://localhost:5000', 'https://lets-fly.vercel.app', 'https://lets-fly-api.vercel.app')
    res.send('Aviation Management System');
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/flight", require("./routes/flight"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/airport", require("./routes/airport"));
app.use("/api/payment", require("./routes/payment"));
app.use("/api/booking", require("./routes/booking"));

app.listen(port, () => {
    console.log(`Server is running on port ${port}...`);
});

module.exports = app;