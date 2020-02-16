const {notificationTypes} = require('../notification/notificationTypes')
const {db} = require('../db/db')
const {config} = require('../../config')

exports.types = notificationTypes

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

exports.load = (rid, callback) => {
    const query = {
        text: "SELECT notifications.senderid, notifications.date, notifications.type, notifications.itemid, notification_type.description, users.name, users.surname FROM notifications \
        INNER JOIN notification_type ON notifications.type = notification_type.id \
        INNER JOIN users ON notifications.senderid = users.userid \
        WHERE notifications.recipientid = $1 ORDER BY date DESC",
        values: [rid]
    }
    db.query(query, (err, notifs) => {
        if (!err) {
            const constructedNotifs = notifs.rows.map((notif) => {
                //use PostgreSQL conditional expressions to determine notification type
                let text = notif.description
                switch(notif.type) {
                    case notificationTypes.JOB_ACCEPT : 
                        notif.description = text.replace("{doer}", notif.name + " " + notif.surname)
                        notif.link = config.protocol + config.domain + "/jobs/details?id=" + notif.itemid
                        delete notif.name
                        delete notif.surname
                    break;
                }
                return notif
            })
            callback(null, constructedNotifs)
        } else {
            callback(err, null)
        }
    })
}