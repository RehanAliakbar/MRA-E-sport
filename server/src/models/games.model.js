const mongoose = require('mongoose')

const gamesSchema = new mongoose.Schema({
    img:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true,
        unique:true
    },
    gameName:{
        type:String,
        required:[true, "Please Enter a Games name you want to create tournament"]
    },
    mode:{
        type:String,
        required:[true, "Please enter a game mode"]
    },
    teams:{
        type:Number,
        required:true
    },
    entry:{
        type:Number,
        required:true
    },
    prize:{
        type:Number,
        required:true
    },
    time:{
        type:Date,
        required:true
    }
})

const gamesModel = mongoose.model('games', gamesSchema)

module.exports = gamesModel