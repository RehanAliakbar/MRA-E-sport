const express = require("express");
const {
  createGame,
  getGames,
  getSingleGame,
  getMyGames,
  getNextGame,
} = require("../controllers/game.controller");
const {
  adminAuthentication,
  userAuthentication,
  authUser,
} = require("../middlewares/auth.middleware");
const upload = require("../middlewares/multer.middelware");
const gameRouter = express.Router();

gameRouter.post(
  "/create-game",
  adminAuthentication,
  upload.single("img"),
  createGame,
);
gameRouter.get("/get-games", getGames);
gameRouter.get("/get-single-game/:id", getSingleGame);
gameRouter.get("/find-my-games/", authUser, getMyGames);
gameRouter.get('/get-next-match',authUser, getNextGame)

module.exports = gameRouter;
