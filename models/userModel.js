const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const UserSchema = new Schema({
    userid: {type: Schema.Types.ObjectId, ref: "Auth", index: true},
    name: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    surname: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    contacts: {
        email: {type: String, required: [true, "can't be blank"]},
        web: [{link: {type: String, maxlength: 500}}],
        phone: {type: String, maxlength: 20, match: [/^[\d ()+]+$/, 'invalid input']}
    },
    reviews: {type: String, default: "No one has reviewed this user yet..."}
}, {timestamps: true})

UserSchema.plugin(uniqueValidator, {message: 'your doer profile is already registed'})

module.exports = mongoose.model('User', UserSchema)