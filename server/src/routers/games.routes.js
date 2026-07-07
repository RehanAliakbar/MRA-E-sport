const express = require("express");
const {
  createGame,
  getGames,
  getSingleGame,
  getMyGames,
  getNextGame,
  deleteGame,
  editGame,
} = require("../controllers/game.controller");
const {
  adminAuthentication,
  userAuthentication,
  authUser,
  employeeOrAdminAuthentication,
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
gameRouter.get('/get-next-match',authUser, getNextGame);
gameRouter.delete("/delete-game/:id", employeeOrAdminAuthentication, deleteGame);
gameRouter.patch("/edit-game/:id", employeeOrAdminAuthentication, editGame);


module.exports = gameRouter;
