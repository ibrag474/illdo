const doersModel = require('../models/doersModel')

exports.search = (req, res) => {
    const json = req.body
    doersModel.find({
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
    })
}