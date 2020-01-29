const express = require('express')
const router = express.Router()

const jobsController = require('../controllers/jobsController')

//GET
router.get('/search', jobsController.search)
router.get('/details?:id', jobsController.details)

module.exports = router