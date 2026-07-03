// Database schemas and native Node file handling libraries require kar rahe hain
const Product = require('../models/Product');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

// 1. Admin Dashboard Controller (/admin/dashboard)
exports.getDashboard = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const totalUsers = await User.countDocuments();
        
        const categories = await Product.distinct('category');
        const totalCategories = categories.length;

        res.render('admin/dashboard', {
            title: 'Admin Dashboard - E-Shop',
            totalProducts,
            totalUsers,
            totalCategories
        });
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Server Error',
            message: 'Dashboard data fetch failed.'
        });
    }
};

// 2. View Products Table (/admin/products)
exports.getProductsTable = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.render('admin/products', {
            title: 'Manage Products - Admin',
            products
        });
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Server Error',
            message: 'Product table fetch failed.'
        });
    }
};

// 3. Add Product Form Page (GET /admin/products/add)
exports.getAddProduct = (req, res) => {
    res.render('admin/add-product', {
        title: 'Add Product - Admin',
        errors: [],
        oldInput: { title: '', description: '', rating: '', fabric: '', category: '' }
    });
};

// 4. Create Product Process (POST /admin/products/add)
exports.postAddProduct = async (req, res) => {
    const { title, description, rating, fabric, category } = req.body;
    let errors = [];
    const imageFile = req.file;

    // Server-side validation
    if (!title || title.trim() === '') {
        errors.push('Product Title likhna zaroori hai!');
    }
    if (!description || description.trim() === '') {
        errors.push('Product Description likhna zaroori hai!');
    }
    if (!category || category.trim() === '') {
        errors.push('Category select karna zaroori hai!');
    }
    if (!imageFile) {
        errors.push('Image upload karna zaroori hai!');
    }

    const parsedRating = parseFloat(rating);
    if (rating && (isNaN(parsedRating) || parsedRating < 0 || parsedRating > 5)) {
        errors.push('Rating 0 se 5 ke beech ka number hona chahiye!');
    }

    // Validation cleanup if error occurs
    if (errors.length > 0) {
        if (imageFile) {
            try {
                fs.unlinkSync(imageFile.path); // Delete uploaded image if validation fails
            } catch (err) {
                console.error(err);
            }
        }
        return res.render('admin/add-product', {
            title: 'Add Product - Admin',
            errors,
            oldInput: { title, description, rating, fabric, category }
        });
    }

    try {
        const newProduct = new Product({
            title,
            description,
            rating: parsedRating || 0,
            fabric: fabric || 'Not Specified',
            category,
            image: imageFile.filename
        });

        await newProduct.save();

        req.session.flash = { success: 'Product successfully add ho gaya hai!' };
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products/add');
    }
};

// 5. Edit Product Form Page (GET /admin/products/edit/:id)
exports.getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.redirect('/admin/products');
        }

        res.render('admin/edit-product', {
            title: 'Edit Product - Admin',
            product,
            errors: []
        });
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};

// 6. Update Product Process (POST /admin/products/edit/:id)
exports.postEditProduct = async (req, res) => {
    const { title, description, rating, fabric, category } = req.body;
    const productId = req.params.id;
    let errors = [];
    const newImageFile = req.file;

    if (!title || title.trim() === '') {
        errors.push('Product Title likhna zaroori hai!');
    }
    if (!description || description.trim() === '') {
        errors.push('Product Description likhna zaroori hai!');
    }
    if (!category || category.trim() === '') {
        errors.push('Category select karna zaroori hai!');
    }

    const parsedRating = parseFloat(rating);
    if (rating && (isNaN(parsedRating) || parsedRating < 0 || parsedRating > 5)) {
        errors.push('Rating 0 se 5 ke beech ka number hona chahiye!');
    }

    // Validation fails check
    if (errors.length > 0) {
        if (newImageFile) {
            try {
                fs.unlinkSync(newImageFile.path);
            } catch (err) {
                console.error(err);
            }
        }
        try {
            const product = await Product.findById(productId);
            return res.render('admin/edit-product', {
                title: 'Edit Product - Admin',
                product: { _id: productId, title, description, rating, fabric, category, image: product.image },
                errors
            });
        } catch (dbErr) {
            return res.redirect('/admin/products');
        }
    }

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.redirect('/admin/products');
        }

        let updatedImage = product.image;
        if (newImageFile) {
            // Delete old physical image file
            const oldImagePath = path.join(__dirname, '..', 'uploads', product.image);
            try {
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            } catch (err) {
                console.error('Purani image unlinking fail:', err.message);
            }
            updatedImage = newImageFile.filename;
        }

        product.title = title;
        product.description = description;
        product.rating = parsedRating || 0;
        product.fabric = fabric || 'Not Specified';
        product.category = category;
        product.image = updatedImage;

        await product.save();

        req.session.flash = { success: 'Product details update ho gayi hain!' };
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};

// 7. Delete Product Process (GET /admin/products/delete/:id)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.redirect('/admin/products');
        }

        // Delete physical file (Required: Delete karte time image bhi delete ho)
        const imagePath = path.join(__dirname, '..', 'uploads', product.image);
        try {
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        } catch (err) {
            console.error('File cleanup failure:', err.message);
        }

        // Delete database record
        await Product.findByIdAndDelete(req.params.id);

        req.session.flash = { success: 'Product completely delete ho gaya hai!' };
        res.redirect('/admin/products');
    } catch (err) {
        console.error(err);
        res.redirect('/admin/products');
    }
};
