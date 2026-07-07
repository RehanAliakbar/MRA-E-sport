const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blackList.model");

exports.adminAuthentication = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(409).json({
      message: "Unauthorized",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "You don't have access",
      });
    }

    req.user = decoded;
    next()
  } catch (err) {
    console.log(err);
    return res.status(409).json({
      message: "Unauthorized",
    });
  }
};


exports.userAuthentication = async (req,res,next)=>{
  const token = req.cookies.token
  if(!token){
    return res.status(400).json({
      message:"Unauthorized"
    })
  }

  try{
    const decoded = await jwt.verify(token, process.env.JWT_SECRET)
    

    if(decoded.role !== 'admin' && decoded.role !== 'user'){
     return res.status(401).json({
        message:"Something went wrong.-"
      })
    }

    req.currentUser = decoded

    next()

  }catch(error){
    console.log(error)
    res.status(401).json({
        message:"Something went wrong"
      })
  }
  
}

exports.employeeOrAdminAuthentication = async (req,res,next)=>{
  const token = req.cookies.token
  if(!token){
    res.status(401).json({
      message:"Token not provided."
    })
  }
  try{
    const decoded = await jwt.verify(token, process.env.JWT_SECRET)
    if(!decoded){
      return res.status(401).json({
        message:"Something went wrong."
      })
    }

    if (decoded.role !== 'admin' && decoded.role !== 'employee'){
      return res.status(403).json({
        message:"You don't have access to perform the task."
      })
    }
    req.currentUser = decoded
    next()

  }catch(err){
    console.log(err)
  }
}

exports.authUser = async (req,res,next)=>{
  const token = req.cookies.token

  if(!token){
    return res.status(401).json({
      message:"Token not provided."
    })
  }

  

  try{

    const isTokenBlackListed = await blacklistModel.findOne({token})
    console.log(isTokenBlackListed)
    if(isTokenBlackListed){
      return res.status(403).json({
        message:"Token is blacklisted"
      })
    }const decoded = jwt.verify(token, process.env.JWT_SECRET)
     
    
    req.currentUser = decoded
    next()

  }catch(err){
    if(err.name === "TokenExpiredError"){
     return res.status(401).json({
        message:"Session expired. Please login again."
      })
    }
    if(err.name === "JsonWebTokenError"){
      return res.status(401).json({
        message:"Invalid Token."
      })
    }

    res.status(500).json({
        message:"Internal server error."
      })
  }
  

}