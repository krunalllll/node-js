// Check validation if user is logged in
const isAuthenticated = (req, res, next) => {
    // Agar session me user object data saved hai to aage badhne denge
    if (req.session && req.session.user) {
        return next();
    }
    
    // Custom session flash message for login alert
    req.session.flash = { error: 'Kripya pehle login karein!' };
    res.redirect('/auth/login');
};

// Check validation if user has admin privileges
const isAdmin = (req, res, next) => {
    // Session state verification for admin role validation
    if (req.session && req.session.user && req.session.user.role === 'admin') {
        return next();
    }
    
    // Custom session flash message for authorization alert
    req.session.flash = { error: 'Aapko is page ko access karne ki permission nahi hai!' };
    res.redirect('/products');
};

// Middlewares module export
module.exports = {
    isAuthenticated,
    isAdmin
};
