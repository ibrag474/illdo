const express = require('express')
const bp = require('body-parser')
const mongoose = require('mongoose')
const jwt = require('./utils/jwt/jwt')
const dbUrl = 'mongodb://127.0.0.1:27017/illdoDb'
const port = 8080
const app = express()

const authRouter = require('./routes/auth')
const doersRouter = require('./routes/doers')

mongoose.connect(dbUrl, {useNewUrlParser : true}, (err) => {
   console.log('mongoDb connected. Error: ', err) 
})

app.use(bp.json())
app.use(bp.urlencoded({extended: false}))

//decode jwt
/*app.use((req, res, next) => {
    const token = req.get('token')
    if (token != null) {
        jwt.decodeToken(token, (err, decoded) => {
            if (err == null) {
                req.user = decoded
                next()
            } else {
                res.json({
                    "error":err
                })
            }
        })
    } else next()
})*/

app.use('/auth', authRouter)
app.use('/doers', doersRouter)

app.listen(port, '127.0.0.1', () => {
    console.log(`Illdo running on port ${port}`)
})

module.exports = app