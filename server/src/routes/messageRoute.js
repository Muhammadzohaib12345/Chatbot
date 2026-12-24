const express = require("express")
const messageRouter = express.Router()
const {sendMessages, getMessages} = require("../controllers/messageController")
const {messageLimit} = require("../middlewares/rateLimit")
const userAuth = require("../middlewares/auth")



messageRouter.post("/messages/:conversationId", userAuth, messageLimit, sendMessages)
messageRouter.get("/messages/:conversationId", userAuth, getMessages)

module.exports = messageRouter  
