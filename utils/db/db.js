const { Pool } = require('pg')

const client = new Pool({
    user: 'ibragim',
    host: 'localhost',
    database: 'illdo',
    password: 'Ibrag103',
    port: 5432,
  })

exports.db = client