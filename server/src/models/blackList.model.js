const mongoose = require('mongoose')
const { applyTimestamps } = require('./user.model')

const blacklistSchema = new mongoose.Schema({
    token:{
        type:String, 
        required:[true, "Token not found"]
    } 
},{
    timestamps:true
})
const blacklistModel = mongoose.model("blacklistToken", blacklistSchema)

module.exports = blacklistModel