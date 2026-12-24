const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const getAIReply = async (messages) => {
    const contents = messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
    }))

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents
    })

    return response.text
}

module.exports = { getAIReply }