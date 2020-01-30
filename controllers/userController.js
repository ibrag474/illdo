const userModel = require('../models/userModel')
const authModel = require('../models/authModel')
const pswdHash = require('../utils/hashPswd')

exports.getUser = (req, res) => {
    const id = req.query.id
    if (id != 0 && id != null) {
        userModel.getUserProfile(id , (err, profile) => {
            if (!err) {
                res.json({user : profile})
            } else console.log(err)
        })
    } else res.status(400).json({error: {message: "User id is missing."}})
}

exports.editUserPassword = (req, res) => {
    const putData = {
        pswd: req.query.new,
        oldpswd: req.query.old
    }
    authModel.findOne({
        _id: req.user.id
    }, 'password', (err, found) => {
        if (!err) {
            pswdHash.compare(putData.oldpswd, found.password, (err, match) => {
                if (match != null) {
                    pswdHash.hash(putData.pswd, (err, hash) => {
                        if (hash != null) {
                            found.password = hash
                            found.save() 
                            res.json({
                                success: {
                                    message: 'Password is changed succesfully.'
                                }
                            })
                        } else {
                            res.status(500).json({
                                message: 'Failed to hash password.',
                                error: err
                            })
                        }
                    })
                } else res.status(403).json({
                    message: 'Please enter current password correctly.'
                })
            })
        } else {
            res.status(404).json({
                message: "Cannot find user with such ID."
            })
        }
    })
}