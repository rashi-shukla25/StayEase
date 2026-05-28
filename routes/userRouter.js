const path=require('path');
const express=require('express');

const userRouter=express.Router();
const homesController = require('../controller/storeController');

// traditional pages (legacy EJS)
userRouter.get("/",homesController.getHomes);
userRouter.get("/index", (req, res) => res.render('store/index', { pageTitle: 'Airbnb - Find Your Perfect Stay', currentPage: 'index', isLoggedIn: req.isLoggedIn }));
userRouter.get("/book/:houseName", homesController.bookHome);
userRouter.post("/confirm-booking", homesController.confirmBooking);
userRouter.get("/favourites", homesController.getFavourites);
userRouter.get("/favorite/:id", homesController.toggleFavourite);
userRouter.get("/bookings", homesController.getBookings);
userRouter.get("/details/:id", homesController.getHomeDetails);

// JSON API endpoints for React frontend
userRouter.get('/api/homes', homesController.getHomes);
userRouter.get('/api/homes/:id', homesController.apiGetHomeById);
userRouter.get('/api/homes/lookup/:houseName', homesController.apiGetHomeByName);
userRouter.get('/api/favourites', homesController.getFavourites);
userRouter.post('/api/favourite/:id', homesController.apiToggleFavourite);
userRouter.get('/api/bookings', homesController.getBookings);
// additional API routes (e.g. create booking) can be added later


module.exports=userRouter;