const Model = require('../models/authModel')
const bcrypt = require('bcrypt')
const jwt = require('../utils/jwt/jwt')

exports.login = (req, res) => {
    const json = req.body
    Model.findOne({"email": json.email}, (err, foundData) => {
        bcrypt.compare(json.password, foundData.password, function(err, found) {
            if (found) {
                jwt.signToken({'id':foundData._id, 'email':foundData.email, 'name':foundData.name, 'surname':foundData.surname}, null, (err, token) => {
                    if (!err) {
                        res.json({
                            'success' : {
                                'message' : 'Logged in successfully.',
                                'token' : token
                            }
                        })
                    }
                })
            } else {
                res.json({
                    "error" : {
                        "message" : "Incorrect password. Try again."
                    }
                })
            }
        })
    })
}

exports.register = (req, res) => {
    const json = req.body
    bcrypt.hash(json.password, 10, (err, hash) => {
        if (hash != null) {
            const newUser = new Model({
                email : json.email, name : json.name, surname : json.surname, password : hash
            })
            newUser.save((err) => {
                if (err) console.log(err);
                else res.json({
                    "success" : {
                        "message" : "Registered successfully."
                    }
                })
            })
        } else {
            res.json({
                "error" : {
                    "message" : "Failed to create account. Please try again.",
                    "exception" : err
                }
            })
        }
    })
}