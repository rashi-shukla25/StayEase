const path=require('path');
const express=require('express');

const hostRouter=express.Router();
const homesController=require('../controller/hostController');
const { checkAuth } = require('../utils/auth');

// Protect all host routes - redirect to login if not authenticated
hostRouter.use(checkAuth);

hostRouter.get("/add-home",homesController.getaddhome);
hostRouter.post("/add-home",homesController.getpost);
hostRouter.get("/list", homesController.getHostHomes);
hostRouter.get("/edit-home/:id", homesController.getEditHome);
hostRouter.post("/edit-home", homesController.postEditHome);
hostRouter.get("/delete-home/:id", homesController.deleteHome);

// API endpoints for host management
hostRouter.get('/api/homes', homesController.getHostHomes);
hostRouter.post('/api/homes', homesController.getpost);
hostRouter.put('/api/homes/:id', homesController.postEditHome);
hostRouter.delete('/api/homes/:id', homesController.deleteHome);
exports.hostRouter=hostRouter;

