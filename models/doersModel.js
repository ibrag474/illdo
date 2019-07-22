const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const DoersListingSchema = new Schema({
    userid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
    reviews: [{
        authorid: {type: String, required: [true, "can't be blank"]},
        rate: {type: Number, required: [true, "can't be blank"]},
        comment: {type: String, maxlength: 500},
        upvotes: [{authorid: String, index: true}],
        downvotes: [{authorid: String, index: true}],
        date: {type: Date, default: Date.now},
        index: true
    }],
    outline: {type: String, minlength: 30, maxlength: 120},
    tags: {type: [String], index: true} // will need to use $addToSet when adding tags to prevent dublicates
}, {timestamps: true})

DoersListingSchema.plugin(uniqueValidator, {message: 'doer with this id is already registered.'})

const DoersProfileSchema = new Schema({
    userid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
    jobs: [{
        clientid: {type: String, required: [true, "can't be blank"]},
        clientReview: {type: String, minlength: 50, maxlength: 500},
        doerCoomment: {type: String, minlength: 30, maxlength: 500},
        desciption: {type: String, minlength: 30, maxlength: 2000},
        started: Date,
        finished: Date
    }],
    contact: {
        email: {type: String, required: [true, "can't be blank"]},
        web: [{link: {type: String, maxlength: 500}}],
        phone: {type: String, maxlength: 20, match: [/^[\d ()+]+$/, 'invalid input']}
    },
    desciption: {type: String, minlength: 50, maxlength: 2000}
    //experience details
})