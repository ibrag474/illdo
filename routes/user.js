const express = require('express')
const router = express.Router()

const userController = require('../controllers/userController')

//GET
router.get('/profile?:id', userController.getUser)

//PUT
router.put('/profile/pswd', userController.editUserPassword)
router.put('/profile', userController.editProfile)

module.exports = router