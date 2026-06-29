const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true,
        
    },
    game:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"games"
    },
    amount:{
        type:Number,
        required:true
    },
    type:{
        type:String,
        required:true
    },
    reason:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const transactionModel = mongoose.model('transactionHistory', transactionSchema)

module.exports = transactionModel