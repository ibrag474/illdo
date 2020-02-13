const userModel = require('../models/userModel')
const notification = require('../utils/notification/notification')

//GET

exports.getUser = (req, res) => {
    const id = req.query.id
    if (id != 0 && id != null) {
        userModel.getUserProfile(id, true, (err, profile) => {
            if (!err) {
                res.json({ user: profile })
            } else console.log(err)
        })
    } else {
        userModel.getUserProfile(req.user.userid, false, (err, profile) => {
            if (!err) {
                res.json({ user: profile })
            } else console.log(err)
        })
    }
}

exports.notifications = (req, res) => {
    notification.load(req.user.userid, (err, notifs) => {
        if (!err) {
            res.status(200).json({notifications: notifs})
        } else {
            console.log(err)
        }
    })
}

//PUT

exports.editUserPassword = (req, res) => {
    const putData = {
        pswd: req.body.new,
        oldpswd: req.body.old
    }
    if (Object.keys(putData).length > 0) {
        userModel.changePassword(req.user.userid, putData, (err, success) => {
            if (!err) {
                res.json({ success: { message: success}})
            } else res.status(400).json({error: err})
        })
    } else res.status(400).json({error: {message: "Invalid parameters"}})
}

exports.editProfile = (req, res) => {
    const putData = {
        web: req.body.web,
        phone: req.body.phone
    }
    if (Object.keys(putData).length > 0) {
        userModel.updateProfile(req.user.userid, putData, (err, success) => {
            if (!err) {
                res.json({ success: { message: success}})
            } else res.status(400).json({error: err})
        })
    } else res.status(400).json({error: {message: "Invalid parameters"}})
}