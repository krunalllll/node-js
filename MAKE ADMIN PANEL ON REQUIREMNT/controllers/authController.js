// User Model import kar rahe hain database operations ke liye
const User = require('../models/User');

// Signup page load handler
exports.getSignup = (req, res) => {
    // Agar pehle se logged in hai, to products page par redirect kar do
    if (req.session.user) {
        return res.redirect('/products');
    }
    res.render('auth/signup', {
        title: 'Signup - E-Shop',
        errors: [],
        oldInput: { name: '', email: '' }
    });
};

// Signup registration logic
exports.postSignup = async (req, res) => {
    const { name, email, password } = req.body;
    let errors = [];

    // Form validations
    if (!name || name.trim() === '') {
        errors.push('Full Name enter karna zaroori hai!');
    }
    if (!email || email.trim() === '') {
        errors.push('Email enter karna zaroori hai!');
    }
    if (!password || password.length < 6) {
        errors.push('Password kam se kam 6 characters ka hona chahiye!');
    }

    if (errors.length > 0) {
        return res.render('auth/signup', {
            title: 'Signup - E-Shop',
            errors,
            oldInput: { name, email }
        });
    }

    try {
        // Checking if email already registered
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            errors.push('Ye Email ID pehle se registered hai!');
            return res.render('auth/signup', {
                title: 'Signup - E-Shop',
                errors,
                oldInput: { name, email }
            });
        }

        // Creating user details (Plain text password save kar rahe hain)
        const newUser = new User({
            name,
            email: email.toLowerCase(),
            password: password // NO BCRYPT HASHING (Plain text saving)
        });

        await newUser.save();

        // Custom session flash message for success
        req.session.flash = { success: 'Account successfully create ho gaya hai. Ab login karein!' };
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        errors.push('Server execution me error aayi hai. Dubara try karein.');
        res.render('auth/signup', {
            title: 'Signup - E-Shop',
            errors,
            oldInput: { name, email }
        });
    }
};

// Login page load handler
exports.getLogin = (req, res) => {
    if (req.session.user) {
        return res.redirect('/products');
    }
    res.render('auth/login', {
        title: 'Login - E-Shop',
        errors: [],
        oldInput: { email: '' }
    });
};

// Login authentication verification
exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    let errors = [];

    if (!email || email.trim() === '') {
        errors.push('Email address fill karna zaroori hai!');
    }
    if (!password) {
        errors.push('Password key fill karna zaroori hai!');
    }

    if (errors.length > 0) {
        return res.render('auth/login', {
            title: 'Login - E-Shop',
            errors,
            oldInput: { email }
        });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase() });
        
        // Plain text checking credentials
        if (!user || user.password !== password) {
            errors.push('Aapka Email ya Password galat hai!');
            return res.render('auth/login', {
                title: 'Login - E-Shop',
                errors,
                oldInput: { email }
            });
        }

        // Setting up user details in session cookie storage
        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        // Redirect based on user privilege role
        if (user.role === 'admin') {
            res.redirect('/admin/dashboard');
        } else {
            res.redirect('/products');
        }
    } catch (err) {
        console.error(err);
        errors.push('Authentication server error.');
        res.render('auth/login', {
            title: 'Login - E-Shop',
            errors,
            oldInput: { email }
        });
    }
};

// Signout session destruction handler
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error(err);
            return res.redirect('/products');
        }
        res.clearCookie('connect.sid');
        res.redirect('/auth/login');
    });
};
