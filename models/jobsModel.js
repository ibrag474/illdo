const {db} = require('../utils/db/db')

// job offer

exports.offer = (params, callback) => {
    const isAcceptedQuery = {
        text: "SELECT accepted FROM jobs WHERE jobid = $1",
        values: [params.jobid]
    }
    db.query(isAcceptedQuery, (err, job) => {
        if (!err) {
            if(job.rows[0].accepted == false) {
                const offerQuery = {
                    text: "INSERT INTO job_accepts (acceptantid, jobid, note, date) VALUES($2, $1, $3, NOW())",
                    values: [params.jobid, params.userid, params.note]
                }
                db.query(offerQuery, (err, success) => {
                    if (!err) {
                        callback(null, "Offer sent.")
                    } else callback(err, null)
                })
                
            }
        } else callback(err, null)
    })
}

// job details

exports.details = (id, callback) => {
    const query = {
        text: "SELECT jobs.jobid, jobs.title, jobs.description, jobs.wageincents, jobs.currency, jobs.country, jobs.city, users.name, users.surname, users.phone, users.email, users.web FROM jobs \
         JOIN users ON jobs.submitter = users.userid \
         WHERE jobs.jobid = $1",
        values: [id]
    }
    db.query(query, (err, details) => {
        if (!err) {
            callback(null, details.rows)
        } else callback(err, null)
    })
}

// jobs search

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
    tags.forEach((tag, index) => {
        tags[index] = "%" + tag + "%"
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
            const ids = jobIds.rows.map((id) => {
                return id.jobid
            })
            callback(null, ids)
        } else callback(err, null)
    })
}

function filterByLocation(ids, location, callback) {
    let query = {
        text: "SELECT * FROM jobs JOIN unnest($1::int[]) WITH ORDINALITY t(jobid, ord) USING (jobid) WHERE jobs.jobid = ANY ($1) AND city = $2 OR country = $3 ORDER BY t.ord",
        values: [ids, location.city, location.country]
    }
    db.query(query, (err, jobs) => {
        if (!err) {
            jobs.rows.map((job) => {
                delete job.ord
            })
            callback(err, jobs)
        } else callback(err, null)
    })
}