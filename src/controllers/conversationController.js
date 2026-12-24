const Message = require("../models/message")
const Conversation = require("../models/conversation")
const userAuth = require("../middlewares/auth")

const createConversations = async(req, res)=>{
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
}

const getConversations = async(req, res)=>{
          try{
    const userId = req.user._id
    let conversations = await Conversation.find({
        userId: userId, 
        isArchived: false,
    }).sort({updatedAt: -1})

    const search = req.query.search
    if(typeof search === "string"){
        conversations = conversations.filter((chat)=>
        chat.title.toLowerCase().includes(search.toLowerCase()))
    }
    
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
}

const deleteConversations = async(req, res)=>{
        try{
const chatId = req.params.id
const userId = req.user._id
const chat = await Conversation.findOneAndDelete({
    _id: chatId,
    userId: userId
})
if(!chat){
    return res.status(404).json({
        message: "Chat not found"
    })
}
await Message.deleteMany({
    conversationId: chatId
})
res.status(200).json({
    message: "Chat deleted successfully!"
})
    }catch(err){
console.error("Delete error ", err.message)
res.status(500).json({
    message: "Something went wrong"
})
    }
}

module.exports = { createConversations, getConversations, deleteConversations}