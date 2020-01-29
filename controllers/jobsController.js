const model = require('../models/jobsModel')

exports.search = (req, res) => {
    if (req.query.tags != null) {
        const tags = Array.isArray(req.query.tags) ? req.query.tags : [req.query.tags]
        let location = new Object()
        if (req.query.country) location.country = req.query.country
        if (req.query.city) location.city = req.query.city
        if (Object.keys(location).length > 0) {
            model.search(tags, location, (err, jobs) => {
                if (!err) {
                    res.json({jobs: jobs})
                } else {
                    console.log(err)
                }
            })
        } else {
            res.status(400).json({error: {message: "Location parameters are missing."}})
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
                res.json({jobs : details})
            } else console.log(err)
        })
    } else res.status(400).json({error: {message: "Job id is missing."}})
}