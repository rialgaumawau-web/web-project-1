const Profile = require('../models/profile');
const requireAuth = require('../middleware/auth');
var express = require('express');
var router = express.Router();

/* Home */
router.get('/', function(req, res) {
    res.render('index');
});

/* Calculator Page */
router.get('/calculator', function(req, res) {
    res.render('calculator', {
        result: null
    });
});

/* Save Profile */
router.post('/calculator', async function(req, res) {

    const name = req.body.name;
    const weight = parseFloat(req.body.weight);
    const goal = req.body.goal;

    const calories = Math.round(weight * 30);

    await Profile.create({
        name,
        weight,
        goal,
        calories
    });

    res.render('calculator', {
        result: calories
    });

});

/* Dashboard */
router.get('/dashboard', async function(req, res) {

    const profiles = await Profile.find();

    res.render('dashboard', {
        profiles
    });

});

/* Protected Edit Profile Page */
router.get('/edit/:id', requireAuth, async function(req, res) {

    const profile = await Profile.findById(req.params.id);

    res.render('edit', {
        profile
    });

});

/* Protected Update Profile */
router.post('/edit/:id', requireAuth, async function(req, res) {

    await Profile.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name,
            weight: req.body.weight,
            goal: req.body.goal,
            calories: Math.round(req.body.weight * 30)
        }
    );

    res.redirect('/dashboard');

});

/* Protected Delete Confirmation */
router.get('/delete/:id', requireAuth, async function(req, res) {

    const profile = await Profile.findById(req.params.id);

    res.render('delete', {
        profile
    });

});

/* Protected Delete Profile */
router.post('/delete/:id', requireAuth, async function(req, res) {

    await Profile.findByIdAndDelete(req.params.id);

    res.redirect('/dashboard');

});

module.exports = router;

