const model = require('../models/jobsModel')

//GET

exports.search = (req, res) => {
    if (req.body.tags != null) {
        const tags = Array.isArray(req.body.tags) ? req.body.tags : [req.body.tags]
        let location = new Object()
        if (req.body.country) location.country = req.body.country
        if (req.body.city) location.city = req.body.city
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

//POST

exports.offer = (req, res) => {
    const id = req.query.id
    if (id != 0 && id != null) {
        const params = {
            jobid: id,
            userid: req.user.userid,
            note: req.body.note
        }
        model.offer(params, (sysErr, success, error) => {
            if (!sysErr) {
                if (!error) {
                    res.json({success: {message: success}})
                } else {
                    res.status(error.status).json(error.details)
                }
            } else console.log(sysErr)
        })
    } else res.status(400).json({error: {message: "Job id is missing."}})
}