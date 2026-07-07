const gamesModel = require("../models/games.model");
const jwt = require("jsonwebtoken");
const uploadFile = require("../services/storage.service");
const participantModel = require("../models/participant");

exports.createGame = async (req, res) => {
  const { title, gameName , mode, slot, entry, prize, date, time, status= 'Upcoming' } = req.body;
  const img = req.file 
  // console.log(req.file)
  console.log("img: ",img)

  if(!img){
    return res.json({
      message:"Image is required."
    })
  }

  console.log(time)
  console.log(Date)

  const result = await uploadFile(img.buffer.toString('base64'))

  const matchTime = new Date(`${date}T${time}`)

  console.log(matchTime)
  const game = await gamesModel.create({
    img:result.url,
    title,
    gameName,
    mode,
    slot,
    remainSlot:slot,
    entry,
    prize,
    time:matchTime,
    status
  });

  res.status(201).json({
    message: "Game Created Successful.",
    game,
  });
};

exports.getGames = async (req,res)=>{
  
  const games = await gamesModel.find()
  console.log(games)

    const now = new Date()
  const gameTime = games.forEach((game)=>{
    console.log(game.time)
    
    const diffMs = game.time - now
    const diffMin = diffMs /(1000 * 60)
    console.log(diffMin.toLocaleString("en-IN"))

    if(Math.abs(diffMin) <= 25){
      game.status = 'Live'
    }else if(diffMin > 25){
      game.status = 'Upcoming'
    } else {
      game.status = "Finished"
    }

     game.save()
  })
  


  // games[0].status = 
  // Math.abs(diffMin) <= 25 ? "Live" 
  // : diffMin >= 2 ? "Upcoming" 
  // : "Finished"

  

  // await games[0].save()
  

  const activeGame = games.filter(game=> game.time > new Date() && game.time > new Date().getHours())
  

  
  

  res.status(200).json({
    message:"Games fetched",
    activeGame,
    games
  })

}

exports.deleteGame = async (req,res)=>{
  const id = req.params.id
  const game = await gamesModel.findByIdAndDelete(id)
  res.status(200).json({
    message:"Game Deleted Successful.",
    game
  })
}

exports.editGame = async (req,res)=>{
  const { title, gameName , mode, slot, entry, prize, date, time } = req.body;
  const id = req.params.id
  const gameToUpdate = await gamesModel.findById(id)
  const game = await gamesModel.findByIdAndUpdate({_id:id},{
    title:title ? title : gameToUpdate.title ,
    gameName:gameName ? gameName : gameToUpdate.gameName ,
    mode:mode ? mode : gameToUpdate.mode ,
    slot:slot ? slot : gameToUpdate.slot ,
    entry:entry ? entry : gameToUpdate.entry ,
    prize:prize ? prize : gameToUpdate.prize ,
    date:date ? date : gameToUpdate.date ,
    time:time ? time : gameToUpdate.time ,
  })
  res.status(200).json({
    message:"Game Updated.",
    game:game
  })
}


exports.getSingleGame = async (req,res)=>{
  const id = req.params.id
  const game = await gamesModel.findById({
    _id:id
  })
  res.status(200).json({
    message:"Tournament found",
    game,
  })
}

exports.getMyGames = async (req,res)=>{
  const user = req.currentUser.id
  console.log(user)
  const games = await participantModel.find({user}).populate("game")
  res.status(200).json({
    games
  })
}

exports.getNextGame = async (req,res)=>{
  const user = req.currentUser.id
  const game = await participantModel.find({user}).populate('game') 
  console.log(game)


  
  let upComingGame = game.filter((participant)=>{
   return participant.game.time > new Date()
  })

  console.log("game: ", upComingGame)

  upComingGame.sort((a,b)=>{
   return a.game.time - b.game.time
  })

  const nextGame = upComingGame[0]
  const gameTime = new Date(nextGame?.game?.time).toLocaleString("en-IN")
  console.log(gameTime);
  // console.log(gameTime);
  res.json({
    message:"Your Upcoming match found.",
    nextGame,
    time:gameTime.split(" ")[1],
    timeMode:gameTime.split(" ")[2],
    
  })
}