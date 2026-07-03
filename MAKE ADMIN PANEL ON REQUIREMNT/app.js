// Zaroori Node aur Express modules ko require kar rahe hain
const express = require('express');
const path = require('path');
const session = require('express-session');
const fs = require('fs');

// Database connection config aur function call
const connectDB = require('./config/db');
connectDB();

// Express app initialize kar rahe hain
const app = express();

// Ensure 'uploads/' folder exists in project directory so Multer works perfectly
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
    console.log('Uploads directory created successfully!');
}

// EJS Template Engine configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body Parser middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serving Static Files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Express Session configuration (Required: Express Session)
app.use(session({
    secret: 'supersecretkeyforecommerceapp123',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        maxAge: 1000 * 60 * 60 * 24 // Cookie validation check set to 24 hours
    }
}));

// Custom Flash message middleware (Session-based, no package needed!)
app.use((req, res, next) => {
    res.locals.user = req.session.user || null; // Dynamic user details access
    res.locals.flash = req.session.flash || null; // Dynamic custom success/error alert objects
    delete req.session.flash; // Read karne ke baad session se clear kar denge taaki agle page reload par gayab ho jaye
    next();
});

// Import route files
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');

// Routes mounting
app.use('/auth', authRoutes); // Auth endpoints
app.use('/', authRoutes); // logout redirect root endpoint
app.use('/', userRoutes); // catalog & detail views
app.use('/admin', adminRoutes); // dashboard & CRUD

// Page Not Found (404) fallback route handler (Required: 404 Page)
app.use((req, res, next) => {
    res.status(404).render('404', { title: '404 - Page Not Found' });
});

// Global Central Error handler middleware (Required: Error Handling)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', {
        title: '500 - Server Error',
        message: err.message || 'Server standard processing error.'
    });
});

// Port configuration
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server started successfully on port ${PORT}`);
    console.log(`Open http://localhost:${PORT}/products in browser`);
});
