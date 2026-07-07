const userModel = require("../models/user.model");
const blacklistModel = require('../models/blackList.model')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const uploadFile = require("../services/storage.service");
const participantModel = require("../models/participant");

exports.createUser = async (req, res) => {
  const { email, username, password, rank, follower, following, role = "user" } = req.body;

    const hash = await bcrypt.hash(password, 10)

  const isUserExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(401).json({
      message: "User Already Exist With Email or Username.",
    });
  }

  const user = await userModel.create({
    username,
    email,
    password:hash,
    rank,
    follower,
    following,
    role,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role,
    },
    process.env.JWT_SECRET,{
      expiresIn:"30m"
    }
  );

  res.cookie("token", token,{
    httpOnly:true,
    secure:process.env.NODE_ENV === "production",
    sameSite:"strict"
  });



  res.status(201).json({
    message: "User created successful.",
    user:{
      id:user._id,
    username: user.username,
    email:user.email,
    role:user.role,
    rank,
    follower,
    following,
    wallet:user.wallet
    }

  });
};

exports.loginUser = async (req,res)=>{
    const {email, password} = req.body

    const loginUser = await userModel.findOne({email})


    if(!loginUser){
      return res.status(401).json({
        message:"Invalid credentials"
      })
    }

    if(!loginUser.password){
      return res.status(401).json({
        message:"Password is required"
      })
    }
    const isValidPassword = await bcrypt.compare(password, loginUser.password)

    if(!isValidPassword){
      return res.status(401).json({
        message:"Please enter a valid password."
      })
    }


    const userState = loginUser.state
    if(!userState){
      res.status(403).json({
        message:"Your account is suspended."
      })
    }

    const token = jwt.sign({
      id:loginUser._id,
      role:loginUser.role
    }, process.env.JWT_SECRET,{
      expiresIn:"7d"
    })

    


    res.cookie('token', token)

    

    res.status(201).json({
      message:"Login successful.",
      user:{
        id:loginUser._id,
      username:loginUser.username,
      email:loginUser.email,
      role:loginUser.role,
      token
      }

    })
    
}

exports.getMe = async (req,res)=>{
  const user = await userModel.findById(req.currentUser.id).select("-password")
  if(!user.state){
    return res.status(403).json({
      message:"Your account has been suspended."
    })
  }
  
  res.status(200).json({
    message:"user fetched successful.",
    user:{
      id:user._id,
      img:user.img,
    username:user.username,
    email:user.email,
    role:user.role,
    rank:user.rank,
    follower:user.follower,
    following:user.following,
    wallet:user.wallet
    }

  })
}

exports.logoutUser = async (req,res)=>{
  const token = req.cookies.token

  if(token){
    await blacklistModel.create({token})
  }

  res.clearCookie('token')
  res.json({
    message:"Logout successful."
  })
}



exports.updateUser = async (req,res)=>{
  const id = req.currentUser.id
  const { username, email, password, newPassword} = req.body
  const img = req.file

  let imgUrl = null

  if(img){
    const result = await uploadFile(img.buffer.toString("base64"))
    imgUrl = result.url
  }
  
  const userToUpdate = await userModel.findById(id)

  let hash = null
  if(password){
  let hash = userToUpdate.password

  if(newPassword){
   hash =  await bcrypt.hash(newPassword, 10)
  }
  const isValidPassword = await bcrypt.compare(userToUpdate.password, password)


  if(!isValidPassword){
    return res.status(401).json({
      message:"Invalid old password"
      
    })
  }
  }

  const isUsernameAlreadyExist = await userModel.findOne({username})
  const isEmailAlreadyExist = await userModel.findOne({email})
  console.log(isUsernameAlreadyExist, isEmailAlreadyExist)


  if(isUsernameAlreadyExist || isEmailAlreadyExist){
    if(isUsernameAlreadyExist && !isEmailAlreadyExist){
      return res.status(401).json({
      message:"User is already exist with given username."
    })
    }else if(!isUsernameAlreadyExist && isEmailAlreadyExist){
      return res.status(401).json({
        message:"User already exist with given email."
      })
    }else if(isUsernameAlreadyExist && isEmailAlreadyExist){
      return res.status(401).json({
        message:"User already exist with given information."
      })
    }
  }

  const user = await userModel.findByIdAndUpdate(
    {
      _id:id
    },{
      img:imgUrl ? imgUrl : userToUpdate.img,
      username:username ? username:  userToUpdate.username,
      email:email ? email : userToUpdate.email,
      password: newPassword ? hash : userToUpdate.password

      
    },{
      new:true
    }
  )

  const updatedUser = user

  res.json({
    message:"User updated successful.",
    username:updatedUser.username,
    email:updatedUser.email,
    img:updatedUser.img
  })
}

exports.getUsers = async (req,res)=>{
  const users = await userModel.find().select('-password')
  const normalUser = users.filter(user=> user.role === 'user')
  const employee = users.filter(user=> user.role === "employee")
  res.status(200).json({
    message:"Users found",
    normalUser,
    employee
  })
}

exports.blockUser = async (req,res)=>{
  const id = req.params.id
  const user = await userModel.findById(id)
  if(user.role === 'admin'){
    return res.status(403).json({
      message:"You can't suspend admin."
    })
  }
  user.state = !user.state
  await user.save()

  res.status(200).json({
    message:`User account has been ${user.state ? "Activated" : "Suspended"}.`,
    user
  })
  
}