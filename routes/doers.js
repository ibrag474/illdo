const express = require('express')
const router = express.Router()

const doersController = require('../controllers/doersController')

//GET
router.get('/search', doersController.search)
router.get('/nearby', doersController.nearby)

module.exports = router