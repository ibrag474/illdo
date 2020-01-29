const express = require('express')
const router = express.Router()

const doersController = require('../controllers/doersController')

//GET
router.get('/search', doersController.search)
router.get('/details?:id', doersController.details)

module.exports = router