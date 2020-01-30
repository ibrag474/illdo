const userModel = require('../models/userModel')

exports.getUser = (req, res) => {
    const id = req.query.id
    if (id != 0 && id != null) {
        userModel.getUserProfile(id, (err, profile) => {
            if (!err) {
                res.json({ user: profile })
            } else console.log(err)
        })
    } else res.status(400).json({ error: { message: "User id is missing." } })
}

exports.editUserPassword = (req, res) => {
    const putData = {
        pswd: req.query.new,
        oldpswd: req.query.old
    }
    if (Object.keys(putData).length > 0) {
        userModel.changePassword(req.user.userid, putData, (err, success) => {
            if (!err) {
                res.json({ success: success })
            } else res.status(400).json({error: err})
        })
    } else res.status(400).json({error: {message: "Invalid parameters"}})
}