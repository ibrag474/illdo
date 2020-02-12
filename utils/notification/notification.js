const {notificationTypes} = require('../notification/notificationTypes')
const {db} = require('../db/db')

exports.create = (type, sid, rid, itemId) => {
    const query = {
        text: "INSERT INTO notifications (recipientId, senderId, date, type, itemId) \
        VALUES ($3, $2, NOW(), $1, $4)",
        values: [type, sid, rid, itemId]
    }
    db.query(query, (err, success) => {
        if (err) {
            console.log(err)
        }
    })
}

exports.types = notificationTypes