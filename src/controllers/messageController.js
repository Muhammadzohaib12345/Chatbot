const Message = require("../models/message")
const Conversation = require("../models/conversation")
const {getAIReply} = require("../services/aiServices")

const sendMessages = async(req, res)=>{
        try{
const userId = req.user._id
const {conversationId} = req.params
const content = req.body?.content
if(typeof content !== "string" || !content.trim()){
    return res.status(400).json({
        message: "Message is required"
    })
}
const chat = await Conversation.findOne({
    _id: conversationId,
    userId: userId
})
if(!chat){
    return res.status(404).json({
        message: "Chat not found"
    })
}
const message = await Message.create({
    conversationId,
    role: "user",
    content
})
if(chat.title === "New Chat"){
    chat.title = content.trim().slice(0, 40)
}
chat.updatedAt = new Date()
await chat.save()

const history = await Message.find({
    conversationId
}).sort({ createdAt: -1}).limit(19)

const replyText = await getAIReply(history.reverse())
console.log("2. AI ka jawab aa gaya")

const reply = await Message.create({
    conversationId,
    role: "assistant",
    content: replyText
})

res.status(200).json({
    data: {
        usermessage: message, 
        reply
    }
})
    }catch (err) {
    console.error("Message error", err.message)

    if (err.status === 503 || err.status === 429) {
        return res.status(503).json({
            message: "AI is busy right now. Please try again in a moment."
        })
    }

    res.status(500).json({ message: "Something went wrong" })
}
}

const getMessages = async(req, res)=>{
     try{
const {conversationId} = req.params
const chat = await Conversation.findOne({
    userId: req.user._id,
    _id: conversationId
})
if(!chat){
    return res.status(404).json({
        message: "Chat not found"
    })
}
    const messages = await Message.find({conversationId}).sort({createdAt: 1})
    res.status(200).json({
        data: messages,
        message: "Your messages fetched successfully!"
    })
    }catch(error){
console.error("Message error ", err.message)
res.status(500).json({
    message: "Something went wrong"
})
    }
}
module.exports = {sendMessages, getMessages}