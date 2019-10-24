const {db} = require('../utils/db/db')
const pswdHash = require('../utils/hashPswd')
const jwt = require('../utils/jwt/jwt')

exports.test = () => {
    db.query('SELECT NOW() as now', (err, res) => {
        if (err) {
          console.log(err.stack)
        } else {
          console.log(res.rows[0])
        }
    })
}

exports.login = (email, pswd, callback) => {
    db.query('SELECT password FROM auth FULL OUTER JOIN users ON auth.userid = users.userid WHERE auth.userid = (SELECT userid FROM users WHERE email = $1)',
    [email], (err, res) => {
        if (!err) {
            pswdHash.compare(pswd, res.rows[0].password, (err, found) => {
              if (found) {
                jwt.signToken({ 'id': res.rows[0]._id, 'email': res.rows[0].email, 'name': res.rows[0].name, 'surname': res.rows[0].surname }, null, (err, token) => {
                    if (!err) {
                      callback(null, token)
                    }
                })
              } else {
                callback('Incorrect password. Try again.', null)
              }
            })
        }
    })
}

exports.register = (json, callback) => {
  db.query('SELECT userid FROM users WHERE email = $1',
    [json.email], (err, res) => {
        if (!err) {
          if (res.rowCount == 0) {
            createAccount(json, (err, status) => {
              if (err) console.log(err)
              callback(null, status)
            })
          } else {
            callback('Provided email is already in use.', false)
          }
        } 
    })
}

function createAccount(json, callback) {
  if (json.email != 'undefined' && json.pswdHash != 'undefined' && json.name != 'undefined' && json.surname != 'undefined') {
    db.query('INSERT INTO users (name, surname, email) VALUES($1, $2, $3) RETURNING userid', 
    [json.name, json.surname, json.email], 
    (err, res) => {
      if (!err) {
        const userid = res.rows[0].userid
        pswdHash.hash(json.password, (err, hash) => {
          if (hash != null) {
            json.pswdHash = hash
            db.query('INSERT INTO auth (userid, password) VALUES($1, $2)', [userid, json.pswdHash], (err, res) => {
              if (err) {
                db.query('DELETE FROM users WHERE userid = $1', [userid], (err, res) =>{})
                callback(err, false)
              } else {
                callback(null, true)
              }
            })
          }
        })
      }
    })
  }
}