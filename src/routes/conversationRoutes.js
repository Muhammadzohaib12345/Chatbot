const express = require("express")
const conversationRouter = express.Router()
const userAuth = require("../middlewares/auth")
const {createConversations, getConversations, deleteConversations} = require("../controllers/conversationController")


conversationRouter.post("/conversations", userAuth, createConversations)
conversationRouter.get("/conversations", userAuth, getConversations)
conversationRouter.delete("/conversations/:id", userAuth, deleteConversations)

module.exports = conversationRouter