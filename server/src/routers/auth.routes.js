const express = require('express')
const authRouter = express.Router()
const {createUser, loginUser, logoutUser, getMe, updateUser} = require('../controllers/auth.controller')
const {initialAuthentication, authUser} = require('../middlewares/auth.middleware')
const upload = require('../middlewares/multer.middelware')

authRouter.post('/register', createUser )
authRouter.post('/login', loginUser  )
authRouter.get('/logout', logoutUser  )
authRouter.get('/get-me',authUser, getMe  )
authRouter.patch('/update-me',authUser, upload.single('img') , updateUser)


module.exports = authRouter