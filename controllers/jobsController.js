const Model = require('../models/jobsModel')

exports.search = (req, res) => {
    const query = {
        tags: req.query.tags,
        country: req.query.country,
        city: req.query.city,
    }
    Model.find({
        "tags": {$in: query.tags},
        location: {
            "country": query.country,
            "city": query.city
        }
    }, (err, foundData) => {
        if (!err) {
            res.json(foundData)
        } else console.log(err)
    })
}