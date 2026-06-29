const mongoose = require('mongoose')

const participantSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    game:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"games",
        required:true
    },
    teamName:{
        type:String,
        required:true
    },
    gameUID:{
        type:String,
        required:true
    },
    mob:{
        type:Number,
        required:true
    }

},{
    timestamps:true
})

const participantModel = mongoose.model('participants', participantSchema)

module.exports = participantModel