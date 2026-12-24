const express = require("express")
const profileRouter = express.Router()
const userAuth = require("../middlewares/auth")
const {getProfile, editProfile} = require("../controllers/profileController")


profileRouter.get("/profile", userAuth, getProfile)
profileRouter.patch("/profile/edit", userAuth, editProfile)

module.exports = profileRouter