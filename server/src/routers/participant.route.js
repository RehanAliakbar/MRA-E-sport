const express = require("express")
const { authUser } = require("../middlewares/auth.middleware")
const { checkJoin, joinTournament, findParticipant, getParticipantByGame, getSingleParticipant } = require("../controllers/participant.controller")
const participantRoute = express.Router()


participantRoute.post('/join-game/:id',authUser, joinTournament)

participantRoute.post('/check-join/:id',authUser, checkJoin)

participantRoute.get('/admin/game-participant/:id',authUser, getParticipantByGame);

participantRoute.get("/find-participant/:id/:game", getSingleParticipant)

// participantRoute.post('/find-participant',authUser, findParticipant)

// participantRoute.post('/find-participant',authUser, findParticipant)

module.exports = participantRoute