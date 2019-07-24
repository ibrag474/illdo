const express = require('express')
const router = express.Router()

const jobsController = require('../controllers/jobsController')

//GET
router.get('/search', jobsController.search)

module.exports = router