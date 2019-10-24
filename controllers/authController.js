const AuthModel = require('../models/authModel')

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
}