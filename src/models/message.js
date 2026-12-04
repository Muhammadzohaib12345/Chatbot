const mongoose = require("mongoose")
const {Schema} = require("mongoose")

const messageSchema = new Schema({
    conversationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conversation",
        required: true
    },
role: {
    type: String,
    required: true,
    enum: ["user", "assistant"]
},
content: {
type: String,
required: true
}
}, {
     timestamps: true
})
messageSchema.index({ conversationId: 1, createdAt: 1 })
const Message = mongoose.model("Message", messageSchema)
module.exports = Message