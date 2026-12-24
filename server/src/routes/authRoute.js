const express = require("express")
const { signup, login, logout } = require("../controllers/authController")
const { authLimit } = require("../middlewares/rateLimit")

const authRouter = express.Router()

authRouter.post("/signup", authLimit, signup)
authRouter.post("/login", authLimit, login)
authRouter.post("/logout", logout)

module.exports = authRouter