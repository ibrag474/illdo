const jwt = require('jsonwebtoken')

const secretKey = 'GjUnrsSbDILiJymIaq9Z5FcwCh4oga58OIdRiGlcU6i7f9sXvY07fpFPbgMsQ2pJ'

exports.signToken = (userData, options, callback) => {
    let _options
    if (options == null)
        _options = {expiresIn: 9900} // change to 900 in live
    else _options = options
    jwt.sign(userData, secretKey, _options, callback)
}

exports.decodeToken = (token, callback) => {
    jwt.verify(token, secretKey, callback)
}