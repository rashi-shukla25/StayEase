// Middleware to initialize isLoggedIn flag
exports.initAuth = (req, res, next) => {
  // Initialize session if not exists
  if (!req.session) {
    req.session = {};
  }
  // Set isLoggedIn flag (false if not logged in, true if logged in)
  req.isLoggedIn = req.session.isLoggedIn || false;
  next();
};

// Middleware to check if user is authenticated
exports.checkAuth = (req, res, next) => {
  if (!req.isLoggedIn) {
    return res.redirect('/login');
  }
  next();
};
