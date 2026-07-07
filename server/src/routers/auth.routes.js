const express = require('express')
const authRouter = express.Router()
const {createUser, loginUser, logoutUser, getMe, updateUser, getUsers, blockUser} = require('../controllers/auth.controller')
const {initialAuthentication, authUser, employeeOrAdminAuthentication, adminAuthentication} = require('../middlewares/auth.middleware')
const upload = require('../middlewares/multer.middelware')

authRouter.post('/register', createUser )
authRouter.post('/login', loginUser  )
authRouter.get('/logout', logoutUser  )
authRouter.get('/get-me',authUser, getMe  )
authRouter.get('/get-all-users',adminAuthentication,  getUsers  )
authRouter.patch('/update-me',authUser, upload.single('img') , updateUser)
authRouter.post('/block-user/:id', employeeOrAdminAuthentication , blockUser)


module.exports = authRouter