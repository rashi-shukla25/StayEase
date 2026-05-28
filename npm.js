console.log(">>> TEST CHANGE <<<");

require('dotenv').config();
const path=require('path');

const express=require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const DB_PATH = process.env.MONGODB_URI || 'mongodb://localhost:27017/airbnb';

const userRouter=require('./routes/userRouter');
const {hostRouter}=require("./routes/hostRouter");
const authRouter=require('./routes/authRouter');
const errorsController=require('./controller/errors');
const { initAuth } = require('./utils/auth');

const { connectDB } = require('./utils/db');

const app=express();

app.set('view engine','ejs');
app.set('views','views');
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // parse JSON bodies from React frontend

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: DB_PATH,
    ttl: 14 * 24 * 60 * 60 // 14 days
  }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 24 hours
}));

// Initialize auth middleware
app.use(initAuth);

// Serve static assets from /public
app.use(express.static(path.join(__dirname, 'public')));
app.use(authRouter);
app.use(userRouter);
app.use("/host",hostRouter);

// API and static middleware for React frontend
// during development the CRA dev server will handle the client; in
// production the compiled files live in client/build
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '..', 'client', 'build');
  app.use(express.static(clientBuildPath));
  // any non-api request should return the React index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

// app.use((re,res,next)=>{
//     res.sendFile(path.join(__dirname,'views','404.html'));
// });
// ✅ Custom 404 page using EJS
app.use(errorsController.pageNotFound);

// In production, serve React client build if it exists
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '..', 'client', 'build');
  if (fs.existsSync(clientBuildPath)) {
    app.use(express.static(clientBuildPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(clientBuildPath, 'index.html'));
    });
  }
}

const port=3000;

// Attempt DB connection but always start the server so static assets can be tested
connectDB()
  .then(() => console.log('connected to db successfully'))
  .catch(err => console.error('error in connecting to db', err));

app.listen(port, () => {
  console.log(`server running on the port address http://localhost:${port}`);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason, p) => {
  console.error('Unhandled Rejection at:', p, 'reason:', reason);
});


