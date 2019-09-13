const Model = require('../models/jobsModel')

exports.search = (req, res) => {
    let optFilters = {}
    if (req.query.tags != null) {
        let location = new Object()
        if (req.query.country) location.country = req.query.country
        if (req.query.city) location.city = req.query.city
        if (location.size != null) optFilters.location = location
    }
    Model.find({
        "tags": {$in: req.query.tags},
        ...optFilters
    }, "-tags", (err, foundData) => {
        if (!err) {
            for (var i in foundData) {
                foundData[i].description = foundData[i].description.substring(0, 80) 
            }
            res.json({jobs: foundData})
        } else console.log(err)
    })
}