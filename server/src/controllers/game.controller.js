const gamesModel = require("../models/games.model");
const jwt = require("jsonwebtoken");
const uploadFile = require("../services/storage.service");
const participantModel = require("../models/participant");

exports.createGame = async (req, res) => {
  const { title, gameName , mode, teams, entry, prize, date, time } = req.body;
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
    teams,
    entry,
    prize,
    time:matchTime,
  });

  res.status(201).json({
    message: "Game Created Successful.",
    game,
  });
};

exports.getGames = async (req,res)=>{
  
  const games = await gamesModel.find()

  res.status(200).json({
    message:"Games fetched",
    games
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