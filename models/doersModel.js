const { db } = require('../utils/db/db')

// doer details

exports.details = (id, callback) => {
    const query = {
        text: "SELECT doers.userid, doers.outline, doers.email, doers.web, doers.phone, doers.description, doers.active, doers.city, doers.country, users.name, users.surname FROM doers \
         JOIN users ON doers.userid = users.userid \
         WHERE doers.userid = $1",
        values: [id]
    }
    db.query(query, (err, details) => {
        if (!err) {
            callback(err, details.rows)
        } else callback(err, null)
    })
}

// doer search
exports.search = (tags, location, callback) => {
    searchByTags(tags, (err, doerIds) => {
        if (!err) {
            filterByLocation(doerIds, location, (err, doers) => {
                if (!err) {
                    const ids = doers.rows.map((row) => {
                        return row.userid
                    })
                    loadTags(ids, (err, tags) => {
                        if (!err) {
                            const doersWtags = doers.rows.map(doer => {
                                const userTags = tags.filter(tag => tag.doerid == doer.userid)
                                doer.tags = userTags.map(tag => {
                                    return tag.tag
                                })
                                return doer
                            })
                            callback(null, doersWtags)
                        } else callback(err, null)
                    })
                } else callback(err, null)
            })
        } else callback(err, null)
    })
}

function searchByTags(tags, callback) {
    let sql = "SELECT doerid FROM doer_tags WHERE"
    const tagNumber = tags.length
    tags.forEach((tag, index) => {
        tags[index] = "%" + tag + "%"
        if (index == 0)
            sql = sql.concat(" tag LIKE $" + (index + 1))
        else if (index <= tagNumber)
            sql = sql.concat(" OR tag LIKE $" + (index + 1))
    });
    sql = sql.concat(" GROUP BY doerid ORDER BY count(doerid) DESC")
    let query = {
        text: sql,
        values: tags
    }
    db.query(query, (err, doerIds) => {
        if (!err) {
            const ids = doerIds.rows.map((row) => {
                return row.doerid
            })
            callback(null, ids)
        } else callback(err, null)
    })
}

function filterByLocation(ids, location, callback) {
    const query = {
        text: "SELECT doers.userid, doers.outline, doers.city, doers.country, users.name, users.surname FROM doers \
         JOIN unnest($1::int[]) WITH ORDINALITY t(userid, ord) USING (userid) JOIN users ON doers.userid = users.userid \
         WHERE doers.userid = ANY ($1) AND (doers.city = $2 OR doers.country = $3) AND doers.active = 1 ORDER BY t.ord",
        values: [ids, location.city, location.country]
    }
    db.query(query, (err, doers) => {
        if (!err) {
            doers.rows.map((doer) => {
                delete doer.ord
            })
            callback(err, doers)
        } else callback(err, null)
    })
}

function loadTags(doersIds, callback) {
    const query = {
        text: "SELECT doerid, tag FROM doer_tags WHERE doerid = ANY ($1) GROUP BY doerid, tag",
        values: [doersIds]
    }
    db.query(query, (err, res) => {
        if (!err) {
            callback(null, res.rows)
        } else {
            callback(err, null)
        }
    })
}