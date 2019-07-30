const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const UserSchema = new Schema({
    userid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
    rating: [{
        authorid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
        rate: {type: Number, min: 1, max: 5, required: [true, "can't be blank"]},
        upvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        downvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        date: {type: Date, default: Date.now}
    }],
    alljobs: [{
        clientid: {type: String, unique: true, required: [true, "can't be blank"]},
        clientreview: {type: String, minlength: 50, maxlength: 500},
        doercomments: {type: [String], minlength: 30, maxlength: 500},
        desciption: {type: String, minlength: 30, maxlength: 2000},
        started: Date,
        finished: Date,
        tags: {type: [String], index: true} // will need to use $addToSet when adding tags to prevent dublicates
    }]
}, {timestamps: true})

UserSchema.plugin(uniqueValidator, {message: 'your doer profile is already registed'})

module.exports = mongoose.model('User', UserSchema)