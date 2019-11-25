const {db} = require('../utils/db/db')

//advanced search
exports.search = (params, callback) => {
    searchTags(params.tags, (err, doerIds) => {
        if (!err) {
            console.log(doerIds)
            /*filterByLocation(doerIds, location, (err, doers) => {
                if (!err) {
                    callback(null, doers.rows)
                } else callback(err, null)
            })*/
        } else callback(err, null)
    })
}

// find doers by distance from user
exports.selectNearby = (params, callback) => {
    
}

/*
remove DISTINCT
count repeating ids and write into separate array, remove repeating ids and sort.
*/ 

function searchTags(tags, callback) {
    let sql ="SELECT DISTINCT doerid FROM doer_tags WHERE"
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
    db.query(query, (err, doerIds) => {
        if (!err) {
            const ids = doerIds.rows.map((id) => {
                return id.doerid
            })
            callback(null, ids)
        } else callback(err, null)
    })
}