const Model = require('../models/authModel')

exports.search = (req, res) => {
    res.json({
        "tags": req.body.tags
    })
}