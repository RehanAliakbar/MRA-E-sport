const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    img:{
        type:String,
        default:"https://img.magnific.com/free-vector/cute-astronaut-playing-vr-game-with-controller-cartoon-vector-icon-illustration-science-technology_138676-13977.jpg"
    },
    username:{
      type:String,
      required:true,
      unique:true  
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:['user', 'admin', "employee"],
        default:'user'
    },
    wallet:{
        type:Number,
        default:0
    },
    rank:{
        type:String,
        required:true,
        default:'Bronze'
    },
    follower:{
        type:Number,
        required:true,
        default:0
    },
    following:{
        type:Number,
        required:true,
        default:0
    },
    state:{
        type:Boolean,
        default:true
    }
   

    
})
const userModel = mongoose.model('users', userSchema)

module.exports = userModel