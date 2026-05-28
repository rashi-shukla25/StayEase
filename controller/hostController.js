const Home = require('../models/home');

exports.getaddhome = (req, res, next) => {
  res.render('host/addhome', {
    pageTitle: "Add Home to Airbnb",
    currentPage: "addhome",
    isLoggedIn: req.isLoggedIn
  });
};

exports.getpost = async (req, res, next) => {
  try {
    console.log('Home registration successful for:', req.body);
    const { houseName, price, location, rating, photourl } = req.body;
    const home = new Home({ houseName, price, location, rating, photourl });
    await home.save();
    if (req.path.startsWith('/api')) {
      return res.status(201).json(home);
    }
    res.render('host/addedhome', { pageTitle: 'home added successfully', currentPage: 'Added', isLoggedIn: req.isLoggedIn });
  } catch (err) {
    next(err);
  }
};

exports.postEditHome = async (req, res, next) => {
  try {
    const { id, houseName, price, location, rating, photourl } = req.body;
    const updated = await Home.findByIdAndUpdate(id, { houseName, price, location, rating, photourl }, { new: true });
    if (req.path.startsWith('/api')) {
      return res.json(updated);
    }
    res.redirect('/host/list');
  } catch (err) {
    next(err);
  }
};

exports.deleteHome = async (req, res, next) => {
  try {
    const id = req.params.id;
    await Home.findByIdAndDelete(id);
    if (req.path.startsWith('/api')) {
      return res.json({ success: true });
    }
    res.redirect('/host/list');
  } catch (err) {
    next(err);
  }
};

exports.getHostHomes = async (req, res, next) => {
  try {
    const homes = await Home.find().lean();
    if (req.path.startsWith('/api')) {
      return res.json(homes);
    }
    res.render('host/host-home-list', { registeredhome: homes, pageTitle: 'Your Homes', currentPage: 'host-list', isLoggedIn: req.isLoggedIn });
  } catch (err) {
    next(err);
  }
};

exports.getEditHome = async (req, res, next) => {
  try {
    const id = req.params.id;
    const home = await Home.findById(id).lean();
    if (!home) return res.redirect('/host/list');
    res.render('host/edit-home', { home, pageTitle: 'Edit Home', isLoggedIn: req.isLoggedIn });
  } catch (err) {
    next(err);
  }
};

exports.postEditHome = async (req, res, next) => {
  try {
    const { id, houseName, price, location, rating, photourl } = req.body;
    await Home.findByIdAndUpdate(id, { houseName, price, location, rating, photourl });
    res.redirect('/host/list');
  } catch (err) {
    next(err);
  }
};

exports.deleteHome = async (req, res, next) => {
  try {
    const id = req.params.id;
    await Home.findByIdAndDelete(id);
    res.redirect('/host/list');
  } catch (err) {
    next(err);
  }
};