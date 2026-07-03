// mongoose package schema helper import kar rahe hain
const mongoose = require('mongoose');

// Product schema model details
const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Product ka title likhna zaroori hai!'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Product ki description likhna zaroori hai!'],
        trim: true
    },
    rating: {
        type: Number,
        default: 0,
        min: [0, 'Rating 0 se kam nahi ho sakti!'],
        max: [5, 'Rating 5 se zyada nahi ho sakti!']
    },
    fabric: {
        type: String,
        default: 'Not Specified',
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category choose karna zaroori hai!'],
        trim: true
    },
    image: {
        type: String,
        required: [true, 'Product ki image file required hai!'] // Image file name database me save hoga
    }
}, {
    timestamps: true
});

// Product model compile aur export
module.exports = mongoose.model('Product', productSchema);
