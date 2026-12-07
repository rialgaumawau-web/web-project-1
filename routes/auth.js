const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Display registration page
router.get('/register', function(req, res) {
    res.render('register', { error: null });
});

// Register a new user
router.post('/register', async function(req, res) {

    const { name, email, password, confirmPassword } = req.body;

    if (![name, email, password, confirmPassword].every(
        value => typeof value === 'string' && value.trim()
    )) {
        return res.render('register', {
            error: 'All fields are required'
        });
    }

    if (password !== confirmPassword) {
        return res.render('register', {
            error: 'Passwords do not match'
        });
    }

    if (password.length < 8 || Buffer.byteLength(password) > 72) {
        return res.render('register', {
            error: 'Password must be at least 8 characters and at most 72 bytes'
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        return res.render('register', {
            error: 'Email is already registered'
        });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    try {
        await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.render('register', {
                error: 'Email is already registered'
            });
        }
        throw err;
    }

    res.redirect('/login');
});

// Display login page
router.get('/login', function(req, res) {
    res.render('login', { error: null });
});

// Login an existing user
router.post('/login', async function(req, res, next) {

    const { email, password } = req.body;

    if (typeof email !== 'string' ||
        typeof password !== 'string') {
        return res.render('login', {
            error: 'Invalid email or password'
        });
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.render('login', {
            error: 'Invalid email or password'
        });
    }

    req.session.regenerate(function(err) {
        if (err) return next(err);

        req.session.userId = user._id.toString();
        req.session.userName = user.name;

        req.session.save(function(err) {
            if (err) return next(err);

            res.redirect('/dashboard');
        });
    });
});

// Logout user
router.post('/logout', function(req, res, next) {

    req.session.destroy(function(err) {
        if (err) return next(err);

        res.clearCookie('connect.sid');
        res.redirect('/login');
    });

});

module.exports = router;