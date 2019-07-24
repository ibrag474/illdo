const express = require('express')
const router = express.Router()

const userController = require('../controllers/userController')

//GET
router.get('/', userController.getMyProfile)
router.get('/:id', userController.getUserById)

module.exports = router