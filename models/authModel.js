const mongoose = require('mongoose')
const Schema = mongoose.Schema
const uniqueValidator = require('mongoose-unique-validator')

const AuthSchema = new Schema({
    email: {type: String, lowercase: true, unique: true, required: [true, "can't be blank"], match: [/\S+@\S+\.\S+/, 'is invalid'], index: true},
    name: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    surname: {type: String, required: [true, "can't be blank"], match: [/^[a-zA-Z]+$/, 'is invalid']},
    password: String,
    salt: String
}, {timestamps: true})

AuthSchema.plugin(uniqueValidator, {message: 'is already taken.'})

module.exports = mongoose.model('Auth', AuthSchema)