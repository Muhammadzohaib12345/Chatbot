const express = require("express")
const Conversation = require("../models/conversation")
const userAuth = require("../middlewares/auth")
const conversationRouter = express.Router()

conversationRouter.post("/conversations", userAuth, async(req, res)=>{
    try{
const userId = req.user._id
const conversation = new Conversation({
    userId
})
const chat = await conversation.save()
res.status(201).json({
    message: "Conversation Created Sucessfully",
    data: chat
})
    }catch(err){
console.error("Conversation error: ", err.message)
return res.status(500).json({
    message: "Failed to create the conversation"
})
    }
})

    conversationRouter.get("/conversations", userAuth, async(req, res)=>{
        try{
    const userId = req.user._id
    const conversations = await Conversation.find({
        userId: userId, 
        isArchived: false,
    }).sort({updatedAt: -1})
    
    res.status(200).json({
        message: "Fetched your conversations successfully",
        data: conversations
    })
        }catch(err){
    console.error("Fetching error", err.message)
    return res.status(500).json({
        message: "Failed to fetched you conversations"
    })
        }
    })

module.exports = conversationRouter