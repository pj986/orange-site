require('dotenv').config();

const express = require('express');
const session = require('express-session');
const csrf = require('csurf');
const http = require('http');

const app = express();
const server = http.createServer(app);

// 🔥 Socket.io
const io = require('socket.io')(server);
global.io = io;

io.on('connection', socket => {
  console.log('Client connecté');
});

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

app.use(csrf());

app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
});

// Routes
app.use('/', require('./routes/publicRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/auth', require('./routes/authRoutes'));

// ⚠️ UN SEUL LISTEN
server.listen(3000, () => {
  console.log('http://localhost:3000');
});