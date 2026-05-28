const bcrypt = require('bcryptjs');
const User = require('../models/user');

// GET request for login page
exports.getLogin = (req, res, next) => {
  res.render('auth/login', {
    pageTitle: 'Login',
    currentPage: 'login',
    isLoggedIn: req.isLoggedIn
  });
};

// GET request for signup page
exports.getSignup = (req, res, next) => {
  res.render('auth/signup', {
    pageTitle: 'Sign Up',
    currentPage: 'signup',
    isLoggedIn: req.isLoggedIn
  });
};

// POST request for signup
exports.postSignup = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password, confirmPassword, userType, terms } = req.body;

    if (!firstName || !lastName || !email || !password || !confirmPassword || !userType) {
      if (req.path.startsWith('/api')) return res.status(400).json({ error: 'Missing fields' });
      return res.redirect('/signup');
    }

    if (password !== confirmPassword) {
      if (req.path.startsWith('/api')) return res.status(400).json({ error: 'Passwords do not match' });
      return res.redirect('/signup');
    }

    if (!terms) {
      if (req.path.startsWith('/api')) return res.status(400).json({ error: 'Terms not accepted' });
      return res.redirect('/signup');
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      if (req.path.startsWith('/api')) return res.status(409).json({ error: 'User exists' });
      return res.redirect('/login');
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = new User({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      password: hashed,
      userType: userType === 'host' ? 'host' : 'guest',
      acceptedTerms: true
    });
    await user.save();

    // Log the user in by creating a session
    req.session.userId = user._id;
    req.session.isLoggedIn = true;
    req.isLoggedIn = true;

    if (req.path.startsWith('/api')) return res.json({ success: true, user: { id: user._id, email: user.email } });
    res.redirect('/');
  } catch (err) {
    next(err);
  }
};

// POST request for login
exports.postLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      if (req.path.startsWith('/api')) return res.status(400).json({ error: 'Missing credentials' });
      return res.redirect('/login');
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      if (req.path.startsWith('/api')) return res.status(401).json({ error: 'Invalid email or password' });
      return res.redirect('/signup');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      if (req.path.startsWith('/api')) return res.status(401).json({ error: 'Invalid email or password' });
      return res.redirect('/login');
    }

    req.session.userId = user._id;
    req.session.isLoggedIn = true;
    req.isLoggedIn = true;

    if (req.path.startsWith('/api')) return res.json({ success: true, user: { id: user._id, email: user.email } });
    res.redirect('/');
  } catch (err) {
    next(err);
  }
};

// GET request for logout
exports.getLogout = (req, res, next) => {
  try {
    req.session.destroy(err => {
      req.isLoggedIn = false;
      if (err) return next(err);
      res.redirect('/');
    });
  } catch (err) {
    next(err);
  }
};
