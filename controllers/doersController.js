const doersModel = require('../models/doersModel')

exports.search = (req, res) => {
    const json = req.body
    doersModel.doerListing
    .find({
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
    }, "location contact tags outline reviews")
    .populate('reviews')
    .exec((err, foundData) => {
        if (!err) {
            res.json(foundData)
        } else console.log(err)
    })
}