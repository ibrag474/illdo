const model = require('../models/doersModel')

exports.search = (req, res) => {
    if (req.body.tags != null) {
        const tags = Array.isArray(req.body.tags) ? req.body.tags : [req.body.tags]
        let location = new Object()
        if (req.body.country) location.country = req.body.country
        if (req.body.city) location.city = req.body.city
        if (Object.keys(location).length > 0) {
            model.search(tags, location, (err, doers) => {
                if (!err) {
                    res.json({ doers: doers })
                } else {
                    console.log(err)
                }
            })
        } else {
            res.status(400).json({ error: { message: "Location parameters are missing." } })
        }
    } else {
        res.status(400).json({error: {message: "At least one tag must be provided."}})
    }
}

exports.details = (req, res) => {
    const id = req.query.id
    if (id != 0 && id != null) {
        model.details(id , (err, details) => {
            if (!err) {
                res.json({doer : details})
            } else console.log(err)
        })
    } else res.status(400).json({error: {message: "Doer id is missing."}})
}