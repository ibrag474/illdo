const userModel = require('../models/userModel')
const authModel = require('../models/authModel')

exports.getMyProfile = (req, res) => {
    const json = req.body
    authModel.findOne({
        _id: req.user.id
    }, (err, foundData) => {
        if (!err) {
            res.json(foundData)
        } else console.log(err)
    })
}

exports.getUserById = (req, res) => {
    
}