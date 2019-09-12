const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const UserSchema = new Schema({
    userid: {type: Schema.Types.ObjectId, ref: "Auth", index: true},
    name: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    surname: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    /*rating: [{
        authorid: {type: String, unique: true, required: [true, "can't be blank"], index: true},
        rate: {type: Number, min: 1, max: 5, required: [true, "can't be blank"]},
        upvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        downvotes: [{authorid: {type: String, unique: true, required: [true, "can't be blank"]}}],
        date: {type: Date, default: Date.now}
    }], create separate model and link to it*/
    // createdJobs: [{}] link to jobsModel
}, {timestamps: true})

UserSchema.plugin(uniqueValidator, {message: 'your doer profile is already registed'})

module.exports = mongoose.model('User', UserSchema)