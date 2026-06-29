const gamesModel = require("../models/games.model");
const participantModel = require("../models/participant");
const transactionModel = require("../models/transaction.model");
const userModel = require("../models/user.model");

exports.joinTournament = async (req, res) => {
  const game = req.params.id;

  const user = req.currentUser.id;

  const { teamName, gameUID, mob } = req.body;

  const gameInfo = await gamesModel.findById(game);
  const entry = gameInfo.entry
  const userInfo = await userModel.findById(user);
   

  const alreadyExist = await participantModel.findOne({ teamName, game });


  if (userInfo.wallet < entry) {
    return res.status(400).json({
      message: "Insufficient balance, need to topUp.",
    });
  }


  if (alreadyExist) {
    return res.status(400).json({
      message: "Team name already exist.",
    });
  }

  
  userInfo.wallet -= entry;

  await userInfo.save();

  const paymentHistory = await transactionModel.create({
    user, 
    game,
    amount:entry,
    type:'Deduct',
    reason:'Joined match'

  })

  let member = await participantModel.create({
    teamName,
    gameUID,
    mob,
    game,
    user,
  });

  member = await member.populate("user", "game");

  res.status(200).json({
    userInfo,
    game,
    member,
    paymentHistory
  });
};

exports.checkJoin = async (req, res) => {
  const gameId = req.params.id;
  const userId = req.currentUser.id;

  const participant = await participantModel.findOne({
    user: userId,
    game: gameId,
  });


  if (participant) {
    return res.status(200).json({
      message: "You have already joined this match.",
    });
  } else {
    return res.status(200).json({
      message: "Join Now.",
    });
  }
};

exports.getParticipantByGame = async (req, res) => {
  const id = req.params.id;
  const participants = await participantModel.find({game:id})
    .populate("user", "_id username email")
    .populate("game", "_id title time prize");
    console.log(id)
    console.log(participants)

  res.json({
     participants
  });
};




exports.findParticipant = async (req, res) => {
  const gameUID = req.body.uid;
  console.log(gameUID);
  const participant = await participantModel
    .findOne({ gameUID })
    .populate("user", "username ")
    .populate("game", "title time prize");
  console.log(participant);
  if(!participant){
    return res.status(401).json({
      message:"Participant not found"
    })
  }
  res.status(200).json({
    participant,
  });
};
