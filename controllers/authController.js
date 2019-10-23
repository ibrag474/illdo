const AuthModel = require('../models/authModel')
const UserModel = require('../models/userModel')
const pswdHash = require('../utils/hashPswd') // perkelti i model pilnai

exports.login = (req, res) => {
    const json = req.body
    AuthModel.login(json.email, json.password, (err, token) => {
        if (!err) {
            res.json({
                'success': {
                    'message': 'Logged in successfully.',
                    'token': token
                }
            })
        } else {
            res.json({
                "error": {
                    "message": err
                }
            })
        }
    })
}

exports.register = (req, res) => {
    const json = req.body
    pswdHash.hash(json.password, (err, hash) => {
        if (hash != null) {
            json.pswdHash = hash
            AuthModel.register(json, (err, status) => {
                if (status) {
                    res.json({
                        "success" : {
                            "message": "Registered successfully."
                        }
                    })
                } else {
                    res.status(500).json({
                        "error": {
                            "message": "Failed to register new user.",
                            "exception": err
                        }
                    })
                }
            })
            /*const authData = new AuthModel({
                email: json.email, password: hash
            })
            authData.save((err) => {
                if (!err) {
                    const userData = new UserModel({
                        userid: authData.id,
                        name: json.name,
                        surname: json.surname,
                        contacts: {
                            email: json.email,
                        }
                    })
                    userData.save((err) => {
                        if(!err) {
                            res.json({
                                "success": {
                                    "message": "Registered successfully."
                                }
                            })
                        } else {
                            AuthModel.deleteOne({_id: authData.id}, (err) => {
                                if (!err) {
                                    res.status(500).json({
                                        "error": {
                                            "message": "Failed to register new user."
                                        }
                                    })
                                }
                            })
                        } 
                    })
                }
            })*/
        } else {
            res.json({
                "error": {
                    "message": "Failed to create account. Please try again.",
                    "exception": err
                }
            })
        }
    })
}