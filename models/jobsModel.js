const {db} = require('../utils/db/db')

exports.search = (tags, location, callback) => {
    searchTags(tags, (err, jobIds) => {
        if (!err) {
            filterByLocation(jobIds, location, (err, jobs) => {
                if (!err) {
                    callback(null, jobs.rows)
                } else callback(err, null)
            })
        } else callback(err, null)
    })
}

function searchTags(tags, callback) {
    let sql ="SELECT DISTINCT jobid FROM job_tags WHERE"
    const tagNumber = tags.length
    tags.forEach((e, index) => {
        tags[index] = "%" + e + "%"
        if (index == 0)
            sql = sql.concat(" tag LIKE $" + (index + 1))
        else if (index <= tagNumber) 
            sql = sql.concat(" OR tag LIKE $" + (index + 1))
    });
    let query = {
        text: sql,
        values: tags
    }
    db.query(query, (err, jobIds) => {
        if (!err) {
            const ids = jobIds.rows.map((id) => {
                return id.jobid
            })
            callback(null, ids)
        } else callback(err, null)
    })
}

function filterByLocation(ids, location, callback) {
    let query = {
        text: "SELECT * FROM jobs WHERE jobid = ANY ($1) AND city = $2 AND country = $3",
        values: [ids, location.city, location.country]
    }
    db.query(query, (err, jobs) => {
        if (!err) {
            callback(err, jobs)
        } else callback(err, null)
    })
}