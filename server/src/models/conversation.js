const mongoose = require("mongoose")
const {Schema} = require("mongoose")
const conversationSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {
        type: String,
        default: "New Chat",
        trim: true,
        maxLength: 100
    },
    isArchived:
    {
        type: Boolean,
        default: false

    }
}, {
    timestamps: true
})
conversationSchema.index({ userId: 1, updatedAt: -1 })
const Conversation = mongoose.model("Conversation", conversationSchema)
module.exports = Conversation