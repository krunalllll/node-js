// Mongoose configuration aur models require kar rahe hain
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

// Database connection invoke kar rahe hain
connectDB();

const seedAdmin = async () => {
    try {
        const adminEmail = 'admin@gmail.com';
        
        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: adminEmail });
        if (existingAdmin) {
            console.log('Admin account pehle se bana hua hai!');
            process.exit(0);
        }

        // Setup naya plain password admin object
        const adminUser = new User({
            name: 'Administrator',
            email: adminEmail,
            password: 'admin123', // plain-text password bina hashing ke save ho raha hai
            role: 'admin'
        });

        // Save admin user in DB
        await adminUser.save();
        console.log('Default Admin Account successfully create ho gaya hai!');
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: admin123`);
        
        process.exit(0);
    } catch (error) {
        console.error(`Admin account seeding fail error: ${error.message}`);
        process.exit(1);
    }
};

// Seed function run karenge
seedAdmin();
