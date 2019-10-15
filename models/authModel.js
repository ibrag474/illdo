const {db} = require('../utils/db/db')

exports.test = () => {
    db.query('SELECT NOW() as now', (err, res) => {
        if (err) {
          console.log(err.stack)
        } else {
          console.log(res.rows[0])
        }
    })
}

exports.login = (email, pswd) => {
    db.query('SELECT auth.password, auth.salt FROM auth WHERE userid = (SELECT userid FROM users WHERE email = $1)',
    [email], (err, res) => {
        if (err) {
            console.log(err.stack)
          } else {
            console.log(res.rows[0])
          } 
    })
}

exports.register = (email, hash, callback) => {
    console.log(email, hash)
}