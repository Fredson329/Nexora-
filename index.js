const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const adminRoutes = require('./routes/admin');
const publicRoutes = require('./routes/public');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
    secret: 'peach-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS
}));

app.use(express.static(path.join(__dirname, 'public')));

// Middleware to pass common data to views
const db = require('./lib/db');
app.use((req, res, next) => {
    res.locals.categories = db.getCategories();
    next();
});

// Routes
app.use('/admin', (req, res, next) => {
    res.locals.layout = 'admin/layout';
    next();
}, adminRoutes);

app.use('/', (req, res, next) => {
    if (req.path.startsWith('/admin')) return next();
    res.locals.layout = 'public/layout';
    next();
}, publicRoutes);

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Quelque chose s\'est mal passé !');
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
