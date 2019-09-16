const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const JobSchema = new Schema({
    submitter: {type: Schema.Types.ObjectId, ref: "User"},
    title: {type: String, maxlength: 80, required: [true, "can't be blank"]},
    description: {type: String, maxlength: 1000, required: [true, "can't be blank"]},
    wage: {
        amountInCents: {type: Number, required: [true, "can't be blank"]},
        currency: {type: String}
    },
    location: {
        country: {type: String, maxlength: 200, require: [true, "can't be blank"]},
        city: {type: String, maxlength: 200, require: [true, "can't be blank"]}
    }, // node-geoCoder will be used in the future
    tags: {type: [String], index: true} // will need to use $addToSet when adding tags to prevent dublicates
}, {timestamps: true})

JobSchema.plugin(uniqueValidator, {message: 'your job listing is already published'})

module.exports = mongoose.model('Job', JobSchema)