const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const DoerListingSchema = new Schema({
    userid: {type: Schema.Types.ObjectId, ref: "User", index: true},
    jobs: [{ // load jobs from jobsModel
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
}, {timestamps: true, toJSON: { virtuals: true }})

DoerListingSchema.plugin(uniqueValidator, {message: 'doer with this id is already registered.'})
DoerListingSchema.index({location: "2dsphere"})

const DoerReviewSchema = new Schema({
    doerid: {type: String, required: [true, "can't be blank"], index: true},
    authorid: {type: Schema.Types.ObjectId, ref: "User", index: true},
    rate: {type: Number, min: 1, max: 5, required: [true, "can't be blank"]},
    comment: {type: String, maxlength: 500},
    //implement upvotes downvotes
    date: {type: Date, default: Date.now}
})

DoerListingSchema.virtual('reviews', {
    ref: 'DoerReview', // The model to use
    localField: 'userid', // Find people where `localField`
    foreignField: 'doerid', // is equal to `foreignField`
  });

module.exports = {
    doerListing: mongoose.model('DoerListing', DoerListingSchema),
    doerReviews: mongoose.model('DoerReview', DoerReviewSchema) 
}