const model = require('../models/jobsModel')

exports.search = (req, res) => {
    if (req.query.tags != null) {
        let location = new Object()
        if (req.query.country) location.country = req.query.country
        if (req.query.city) location.city = req.query.city
        if (location.size != null) {
            optFilters.location = location
            model.search(req.query.tags, location, (err, jobs) => {
                if (!err) {
                    res.json({jobs: jobs})
                } else {
                    console.log(err)
                }
            })
        } else {
            res.status(400).json({error: {message: "Location parameters is missing."}})
        }
    }
}

exports.jobDetails = (req, res) => {
    /*Model.findOne({_id: req.query.id})
    .populate('submitter', '-userid')
    .exec((err, found) => {
        if (!err) {
            res.json(found)
        } else {
            res.status(404).json({error: err})
        }
    })*/
}