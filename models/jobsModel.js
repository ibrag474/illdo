const {db} = require('../utils/db/db')

exports.search = (tags, location, callback) => {
    let sql ="SELECT jobid FROM job_tags WHERE"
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
    db.query(query, (err, res) => {
        if (!err) {
            console.log(res.rowCount)
        } else console.log(err)
    })
    // add filtering by country and city, select jobs from jobs table
}