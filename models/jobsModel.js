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
    let sql ="SELECT jobid FROM job_tags WHERE"
    const tagNumber = tags.length
    tags.forEach((e, index) => {
        tags[index] = "%" + e + "%"
        if (index == 0)
            sql = sql.concat(" tag LIKE $" + (index + 1))
        else if (index <= tagNumber) 
            sql = sql.concat(" OR tag LIKE $" + (index + 1))
    });
    sql = sql.concat("GROUP BY jobid ORDER BY count(jobid) DESC")
    let query = {
        text: sql,
        values: tags
    }
    db.query(query, (err, jobIds) => {
        if (!err) {
            console.log(jobIds.rows)
            const ids = jobIds.rows.map((id) => {
                return id.jobid
            })
            callback(null, ids)
        } else callback(err, null)
    })
}

function filterByLocation(ids, location, callback) {
    const idArray = ids.map((id) => { return id.toString() })
    idStringArray = idArray.map((id) => { return "'" + id.replace("'", "''") + "'"; }).join();
    console.log(ids)
    let query = {
        text: "SELECT * FROM jobs JOIN unnest($1::int[]) WITH ORDINALITY t(jobid, ord) USING (jobid) WHERE jobs.jobid = ANY ($1) AND city = $2 AND country = $3 ORDER BY t.ord",
        values: [ids, location.city, location.country]
    }
    console.log(query.text)
    db.query(query, (err, jobs) => {
        if (!err) {
            console.log(jobs.rows)
            callback(err, jobs)
        } else callback(err, null)
    })
}