const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Direct home page redirect to product listing page
router.get('/', (req, res) => {
    res.redirect('/products');
});

// Shop products catalog route
router.get('/products', userController.getProducts);

// Individual product details description page
router.get('/products/:id', userController.getProductById);

module.exports = router;
