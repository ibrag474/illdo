const { db } = require('../utils/db/db')

// Profile details

exports.getUserProfile = (id, callback) => {
    const query = {
        text: "SELECT name, surname, web FROM users WHERE userid = $1",
        values: [id]
    }
    db.query(query, (err, profile) => {
        if (!err) {
            callback(err, profile.rows[0])
        } else callback(err, null)
    })
}