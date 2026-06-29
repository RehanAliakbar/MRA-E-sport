const gamesModel = require("../models/games.model");
const transactionModel = require("../models/transaction.model");
const userModel = require("../models/user.model");

exports.getTransactionHistory = async (req,res)=>{
  const id = req.currentUser.id
  console.log(id)
  const history = await transactionModel.find({user:id})
  res.status(200).json({
    message:"History fetched.", 
    history
  })
}


exports.distributePrize = async (req,res)=>{
  const userId = req.params.id
  const gameId = req.params.game
  const game = await gamesModel.findById(gameId)
  //
  const winner = await userModel.findById(userId)
  console.log(winner)

  const transactionHistory = await transactionModel.create({
    user:winner, 
    game, 
    amount:game.prize,
    type:"Credit",
    reason:"win a Match"
  })



  const winnerUser = await userModel.findByIdAndUpdate(
    {_id:userId},
    {
      wallet : winner.wallet += game.prize
    },
    {returnDocument:'after'}
  );
  res.json({
    winnerUser,
    game
  })
}

