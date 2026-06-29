const express = require("express")
const transactionRouter = express.Router()
const transactionModel = require('../models/transaction.model')
const {  getTransactionHistory, distributePrize } = require("../controllers/transaction.controller")
const { authUser, adminAuthentication } = require("../middlewares/auth.middleware")


transactionRouter.get('/transaction/history',authUser, getTransactionHistory)
transactionRouter.post('/transaction/distribute-prize/:id/:game',adminAuthentication, distributePrize)


module.exports = transactionRouter