const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    weight: {
        type: Number,
        required: true
    },

    goal: {
        type: String,
        required: true
    },

    calories: {
        type: Number,
        required: true
    }

});

module.exports = mongoose.model(
    'Profile',
    ProfileSchema
);
