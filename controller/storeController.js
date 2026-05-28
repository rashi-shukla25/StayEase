const Home = require('../models/home');

const fs = require('fs');
const path = require('path');

exports.getHomes = async (req, res, next) => {
    try {
        const homes = await Home.find().lean();
        // load image links from public/data/image-links.json
        let images = [];
        try {
            const imgPath = path.join(__dirname, '..', 'public', 'data', 'image-links.json');
            const raw = fs.readFileSync(imgPath, 'utf8');
            images = JSON.parse(raw);
        } catch (e) {
            images = [];
        }
        // if request is for API, send JSON
        if (req.path.startsWith('/api')) {
            return res.json(homes);
        }
        res.render('store/home-list', { registeredhome: homes, images, pageTitle: 'airbnb home', currentPage: 'home', isLoggedIn: req.isLoggedIn });
    } catch (err) {
        next(err);
    }
};

// API helper: get single home by ID
exports.apiGetHomeById = async (req, res, next) => {
    try {
        const home = await Home.findById(req.params.id).lean();
        if (!home) {
            return res.status(404).json({ error: 'Home not found' });
        }
        res.json(home);
    } catch (err) {
        next(err);
    }
};

// API helper: lookup by houseName (for reserve page)
exports.apiGetHomeByName = async (req, res, next) => {
    try {
        const home = await Home.findOne({ houseName: req.params.houseName }).lean();
        if (!home) {
            return res.status(404).json({ error: 'Home not found' });
        }
        res.json(home);
    } catch (err) {
        next(err);
    }
};

exports.getHomeDetails = async (req, res, next) => {
    try {
        const id = req.params.id;
        const home = await Home.findById(id).lean();
        if (req.path.startsWith('/api')) {
            return exports.apiGetHomeById(req, res, next);
        }
        if (home) {
            res.render('store/home-details', { home: home, pageTitle: `${home.houseName} Details`, currentPage: 'details', isLoggedIn: req.isLoggedIn });
        } else {
            res.redirect('/');
        }
    } catch (err) {
        next(err);
    }
};

// ... other handlers below remain unchanged or similar API support added as needed


exports.bookHome = async (req, res, next) => {
    try {
        const houseName = req.params.houseName;
        const home = await Home.findOne({ houseName }).lean();
        if (home) {
            res.render('store/reserve', { home: home, pageTitle: `Book ${home.houseName}`, currentPage: 'reserve', isLoggedIn: req.isLoggedIn });
        } else {
            res.redirect('/');
        }
    } catch (err) {
        next(err);
    }
};

exports.confirmBooking = (req, res, next) => {
    const { houseName, checkin, checkout, guests } = req.body;
    console.log('Booking confirmed:', { houseName, checkin, checkout, guests });
    res.render('store/bookings', { booking: { houseName, checkin, checkout, guests }, pageTitle: 'Booking Confirmed', currentPage: 'bookings', isLoggedIn: req.isLoggedIn });
};

exports.getFavourites = async (req, res, next) => {
    try {
        const favourites = await Home.find({ isFavorite: true }).lean();
        if (req.path.startsWith('/api')) {
            return res.json(favourites);
        }
        res.render('store/favourite', { favourites, pageTitle: 'My Favourites', currentPage: 'favourites', isLoggedIn: req.isLoggedIn });
    } catch (err) {
        next(err);
    }
};

// toggle favourite via API POST for frontend
exports.apiToggleFavourite = async (req, res, next) => {
    try {
        const id = req.params.id;
        const home = await Home.findById(id);
        if (!home) return res.status(404).json({ error: 'Home not found' });
        home.isFavorite = !home.isFavorite;
        await home.save();
        res.json({ success: true, isFavorite: home.isFavorite });
    } catch (err) {
        next(err);
    }
};

exports.toggleFavourite = async (req, res, next) => {
    try {
        const id = req.params.id;
        const home = await Home.findById(id);
        if (!home) return res.redirect('/');
        home.isFavorite = !home.isFavorite;
        await home.save();
        const referer = req.get('referer');
        return res.redirect(referer || '/');
    } catch (err) {
        next(err);
    }
};

exports.getBookings = (req, res, next) => {
    if (req.path.startsWith('/api')) {
        // return an empty array or actual bookings when that feature exists
        return res.json([]);
    }
    res.render('store/bookings', { booking: null, pageTitle: 'My Bookings', currentPage: 'bookings', isLoggedIn: req.isLoggedIn });
};

exports.getHomeDetails = async (req, res, next) => {
    try {
        const id = req.params.id;
        const home = await Home.findById(id).lean();
        if (home) {
            res.render('store/home-details', { home: home, pageTitle: `${home.houseName} Details`, currentPage: 'details', isLoggedIn: req.isLoggedIn });
        } else {
            res.redirect('/');
        }
    } catch (err) {
        next(err);
    }
};