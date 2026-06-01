const mongoose = require('mongoose');

async function connectDB() {
    await mongoose.connect('mongodb+srv://yt:WXHjMTMjBEuxEEQX@cluster0.xpngowx.mongodb.net/halley')

    console.log('Connected to MongoDB');
}

module.exports = connectDB;