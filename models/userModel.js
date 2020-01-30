const { db } = require('../utils/db/db')
const pswdHash = require('../utils/hashPswd')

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

// Change user's password

exports.changePassword = (id, putData, callback) => {
    const oldPaswdQuery = {
        text: "SELECT password FROM auth WHERE userid = $1",
        values: [id]
    }
    db.query(oldPaswdQuery, (err, oldpswd) => {
        if (!err) {
            pswdHash.compare(putData.oldpswd, oldpswd.rows[0].password, (err, match) => {
                if (match) {
                    pswdHash.hash(putData.pswd, (err, hash) => {
                        if (!err) {
                            const pswdChangeQuery = {
                                text: "UPDATE auth SET password = $2 WHERE userid = $1",
                                values: [id, hash]
                            }
                            db.query(pswdChangeQuery, (err, success) => {
                                if (!err) {
                                    callback (null, 'Password changed successfully.')
                                } else {
                                    callback('Failed to change password.', null)
                                }
                            })
                        } else {
                            callback('Failed to hash new password.', null)
                        }
                    })
                } else {
                    callback('Incorrect old password. Try again.', null)
                }
            })
        } else callback(err, null)
    })
}