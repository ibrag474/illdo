const { Client } = require('pg')

const client = new Client({
    user: 'ibragim',
    host: 'localhost',
    database: 'illdo',
    password: 'Ibrag103',
    port: 5432,
  })

exports.db = client