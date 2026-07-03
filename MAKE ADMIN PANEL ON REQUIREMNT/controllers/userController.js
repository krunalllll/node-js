// Product database model coordinate list setup
const Product = require('../models/Product');

// Product listing catalog listing logic
exports.getProducts = async (req, res) => {
    try {
        const searchQuery = req.query.search || '';
        const categoryFilter = req.query.category || '';
        const page = parseInt(req.query.page) || 1;
        const limit = 6; // Maximum 6 products shown per page
        const skip = (page - 1) * limit;

        let queryCriteria = {};

        // Case-insensitive regex filter check for title/desc matching
        if (searchQuery) {
            queryCriteria.$or = [
                { title: { $regex: searchQuery, $options: 'i' } },
                { description: { $regex: searchQuery, $options: 'i' } }
            ];
        }

        // Category filter matching
        if (categoryFilter) {
            queryCriteria.category = categoryFilter;
        }

        // Distinct categories list compile
        const categories = await Product.distinct('category');

        // Total products count matching criteria
        const totalProducts = await Product.countDocuments(queryCriteria);

        // Sorting check (Latest products compile query - sorted by new insertion date)
        const products = await Product.find(queryCriteria)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.render('user/index', {
            title: 'Catalog - E-Shop',
            products,
            categories,
            selectedCategory: categoryFilter,
            searchQuery,
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit),
            totalProducts
        });
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Server Error',
            message: 'Products load karne me database failure query error aayi.'
        });
    }
};

// Get single product detail controller
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).render('404', { title: '404 - Product Not Found' });
        }

        res.render('user/details', {
            title: `${product.title} - Details`,
            product
        });
    } catch (err) {
        console.error(err);
        if (err.name === 'CastError') {
            return res.status(404).render('404', { title: '404 - Product Not Found' });
        }
        res.status(500).render('error', {
            title: 'Server Error',
            message: 'Details fetch error.'
        });
    }
};
