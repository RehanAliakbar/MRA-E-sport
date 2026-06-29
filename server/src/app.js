const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config()

const authRouter = require('./routers/auth.routes')
const gameRouter = require('./routers/games.routes')
const participantRoute = require('./routers/participant.route')
const transactionRouter = require('./routers/transaction.routes')

const app = express()

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));


app.use(express.json())
app.use(cookieParser())
app.use('/api/auth', authRouter)
app.use('/api/games', gameRouter)
app.use('/api/games', participantRoute)
app.use('/api/user', transactionRouter)


module.exports = app