const express = require('express')
const bp = require('body-parser')
const jwt = require('./utils/jwt/jwt')
const port = 8080
const app = express()
const {db} = require('./utils/db/db')

const authRouter = require('./routes/auth')
const doersRouter = require('./routes/doers')
const userRouter = require('./routes/user')
const jobsRouter = require('./routes/jobs')

app.use(bp.json())
app.use(bp.urlencoded({extended: false}))

db.connect()

//decode jwt
app.use((req, res, next) => {
    const token = req.get('token')
    const path = req.path
    if (token != null) {
        jwt.decodeToken(token, (err, decoded) => {
            if (err == null) {
                req.user = decoded
                next()
            } else {
                res.status(401).json({
                    error: {
                        expired: true,
                        message: 'Token expired'
                    }
                })
            }
        })
    } else {
        if (req.path.split('/')[1] == 'auth') next()
        else res.status(401).json({
            error: {
                message: 'Not authorized'
            }
        })
    }
})

app.use('/auth', authRouter)
app.use('/doers', doersRouter)
app.use('/user', userRouter)
app.use('/jobs', jobsRouter)

app.listen(port, /*'127.0.0.1'*/'192.168.1.235', () => {
    console.log(`Illdo running on port ${port}`)
})

module.exports = app
