const mongoose = require('mongoose');

// Connect to the database
const connectDB = () => {
    try {
        mongoose.connect(process.env.DATABASE_URI, (err) => {
            if (err)
                return console.log(err);

            console.log("Database Connected!");
        });
    } catch (err) {
        console.log(err);
    }
}

module.exports = connectDB;