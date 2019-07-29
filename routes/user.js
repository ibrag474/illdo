const express = require('express')
const router = express.Router()

const userController = require('../controllers/userController')

//GET
router.get('/profile?:id', userController.getUserById)

//PUT
router.put('/profile/pswd', userController.editUserPassword)

module.exports = router