const rateLimit = require("express-rate-limit")

const messageLimit = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    keyGenerator: (req) => req.user._id.toString(),
    message: { message: "Too many messages. Please wait a minute." }
})

const authLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    message: { message: "Too many attempts. Please try again later." }
})

module.exports = { messageLimit, authLimit }