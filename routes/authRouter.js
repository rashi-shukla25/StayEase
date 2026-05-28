const path = require('path');
const express = require('express');

const authRouter = express.Router();
const authController = require('../controller/authController');

// GET request for login page
authRouter.get("/login", authController.getLogin);

// GET request for signup page
authRouter.get('/signup', authController.getSignup);

// POST request for login
authRouter.post("/login", authController.postLogin);
// API login (JSON)
authRouter.post("/api/login", authController.postLogin);

// POST request for signup
authRouter.post('/signup', authController.postSignup);
// API signup
authRouter.post('/api/signup', authController.postSignup);

// GET request for logout
authRouter.get("/logout", authController.getLogout);

module.exports = authRouter;
