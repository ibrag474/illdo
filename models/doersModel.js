const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const DoerListingSchema = new Schema({
    userid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
    reviews: [{
        authorid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
        rate: {type: Number, min: 1, max: 5, required: [true, "can't be blank"]},
        comment: {type: String, maxlength: 500},
        upvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        downvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        date: {type: Date, default: Date.now}
    }],
    jobs: [{
        clientid: {type: String, unique: true, required: [true, "can't be blank"]},
        clientReview: {type: String, minlength: 50, maxlength: 500},
        doerComments: {type: [String], minlength: 30, maxlength: 500},
        desciption: {type: String, minlength: 30, maxlength: 2000},
        started: Date,
        finished: Date
    }],
    outline: {type: String, minlength: 30, maxlength: 120},
    location: {
        type: {type: String},
        coordinates: [Number] 
    },
    contact: {
        email: {type: String, required: [true, "can't be blank"]},
        web: [{link: {type: String, maxlength: 500}}],
        phone: {type: String, maxlength: 20, match: [/^[\d ()+]+$/, 'invalid input']}
    },
    desciption: {type: String, minlength: 50, maxlength: 2000},
    tags: {type: [String], index: true} // will need to use $addToSet when adding tags to prevent dublicates
}, {timestamps: true})

DoerListingSchema.plugin(uniqueValidator, {message: 'doer with this id is already registered.'})
DoerListingSchema.index({location: "2dsphere"})

module.exports = mongoose.model('DoerListing', DoerListingSchema)