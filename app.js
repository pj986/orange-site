require('dotenv').config();

const express = require('express');
const session = require('express-session');
const csrf = require('csurf');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: 'secret123',
  resave: false,
  saveUninitialized: true
}));

app.use(csrf());

app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
});

app.use('/', require('./routes/publicRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/auth', require('./routes/authRoutes'));

app.listen(3000, () => console.log('http://localhost:3000'));
const http = require('http');
const server = http.createServer(app);
const io = require('socket.io')(server);

global.io = io;

io.on('connection', socket => {
  console.log('Admin connecté');
});

server.listen(3000);