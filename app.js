require('express-async-errors');

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

require('dotenv').config();

const session = require('express-session');
const mongoStorePackage = require('connect-mongo');
const MongoStore = mongoStorePackage.default || mongoStorePackage;

const connectDB = require('./config/database');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var authRouter = require('./routes/auth');
const csrfProtection = require('./middleware/csrf');

var app = express();

connectDB();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is required');
}

if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: process.env.DB_CONNECTION
    }),

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));


app.use(function(req, res, next) {
    res.locals.userId = req.session.userId || null;
    res.locals.userName = req.session.userName || null;
    next();
});
app.use(csrfProtection);

app.use('/', authRouter);
app.use('/', indexRouter);
app.use('/users', usersRouter);


app.use(function(req, res, next) {
    next(createError(404));
});

app.use(function(err, req, res, next) {
    res.locals.message = err.message;

    res.locals.error =
        req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;