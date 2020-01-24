const model = require('../models/doersModel')

exports.search = (req, res) => {
    if (req.query.tags != null) {
        let location = new Object()
        if (req.query.country) location.country = req.query.country
        if (req.query.city) location.city = req.query.city
        if (Object.keys(location).length > 0) {
            model.search(req.query.tags, location, (err, doers) => {
                if (!err) {
                    res.json({ doers: doers })
                } else {
                    console.log(err)
                }
            })
        } else {
            res.status(400).json({ error: { message: "Location parameters are missing." } })
        }
    }
}