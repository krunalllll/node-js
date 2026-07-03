// Mongoose package ko import kar rahe hain database connect karne ke liye
const mongoose = require('mongoose');

// MongoDB Connection URI - Aap local database ya Atlas Connection string ko yahan directly paste kar sakte hain
const MONGO_URI = 'mongodb://127.0.0.1:27017/ecommerce_db';

// Connection trigger function
const connectDB = async () => {
    try {
        // Direct MONGO_URI connection execute kar rahe hain
        const conn = await mongoose.connect(MONGO_URI);
        
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection fail error: ${error.message}`);
        // Program execution exit kar rahe hain failure code (1) ke saath
        process.exit(1);
    }
};

// Function export kar rahe hain main index/app file me use karne ke liye
module.exports = connectDB;
