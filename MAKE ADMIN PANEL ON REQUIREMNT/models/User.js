// mongoose schema creation package import kar rahe hain
const mongoose = require('mongoose');

// User schema structure setup
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Naam enter karna zaroori hai!'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email ID enter karna zaroori hai!'],
        unique: true, // Ek email par ek hi registration ho sakega
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password enter karna zaroori hai!'] // plain-text password store karenge
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Sirf user aur admin hi roles ho sakte hain
        default: 'user' // Default role user hoga
    }
}, {
    timestamps: true // Auto-created records for creation & updates timing
});

// User model compile aur export
module.exports = mongoose.model('User', userSchema);
