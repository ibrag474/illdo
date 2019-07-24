const Model = require('../models/jobsModel')

exports.search = (req, res) => {
    const json = req.body
    /*Model.DoerListing.find({
        tags: {$in: json.tags}, 
        location: {
            $near: {
                $geometry: {
                    type:"Point", 
                    coordinates:[25, 54],
                    $maxDistance: json.maxDistance
                }
            }
        }
    }, (err, foundData) => {
        if (!err) {
            res.json(foundData)
        } else console.log(err)
    })*/
}