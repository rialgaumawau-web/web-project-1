<<<<<<< HEAD
const Profile = require('../models/Profile');

var express = require('express');
var router = express.Router();

/* Home */
=======
/*index finished for routes*/
var express = require('express');
var router = express.Router();

let profiles = [];

>>>>>>> e17046df1e084976044f2e5de752fb917d20176d
router.get('/', function(req, res) {
    res.render('index');
});

<<<<<<< HEAD
/* Calculator Page */
router.get('/calculator', function(req, res) {

    res.render('calculator', {
        result: null
    });

});

/* Save Profile */
router.post('/calculator', async function(req, res) {
=======
router.get('/calculator', function(req, res) {
    res.render('calculator', { result: null });
});

router.post('/calculator', function(req, res) {
>>>>>>> e17046df1e084976044f2e5de752fb917d20176d

    const name = req.body.name;
    const weight = parseFloat(req.body.weight);
    const goal = req.body.goal;

<<<<<<< HEAD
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
/* Edit Profile Page */
router.get('/edit/:id', async function(req, res) {

    const profile =
        await Profile.findById(req.params.id);

    res.render('edit', {
        profile
    });

});

/* Update Profile */
router.post('/edit/:id', async function(req, res) {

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

/* Delete Confirmation */
router.get('/delete/:id', async function(req, res) {

    const profile =
        await Profile.findById(req.params.id);

    res.render('delete', {
        profile
    });

});

/* Delete Profile */
router.post('/delete/:id', async function(req, res) {

    await Profile.findByIdAndDelete(
        req.params.id
    );

    res.redirect('/dashboard');

=======
    let calories = Math.round(weight * 30);

    profiles.push({
        name: name,
        goal: goal,
        calories: calories
    });

    res.render('calculator', {
        result: calories
    });
});

router.get('/dashboard', function(req, res) {
    res.render('dashboard', {
        profiles: profiles
    });
>>>>>>> e17046df1e084976044f2e5de752fb917d20176d
});

module.exports = router;

