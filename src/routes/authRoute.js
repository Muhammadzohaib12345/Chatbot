const express = require("express")
const authRouter = express.Router()
const bcrypt = require("bcrypt")
const signupValidation = require("../utils/validator")
const User = require("../models/user")
const userAuth = require("../middlewares/auth")


authRouter.post("/signup", async(req, res)=>{
    try{
signupValidation(req)
const {firstName, email, password, lastName } = req.body
const existingUser = await User.findOne({email})
if(existingUser){
    return res.status(409).json({
        message: "An account already exists with this email"
    })
}
const passwordHash = await bcrypt.hash(password, 10)
const user = new User({
    firstName, 
    lastName,
    email,
    password: passwordHash
})
await user.save()
res.status(201).json({
    message: `${firstName}, your account has been created successfully`
})
    }
    catch(err){
        if(err.code === 11000){
            return res.status(409).json({
                message: "An account already exists with this email"
            })
        }
res.status(400).json({
    message: err.message
})
    }
})

authRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        if (
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                message: "Invalid email or password"
            })
        }
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password")
        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }

        const isPassword = await user.validatePassword(password)

        if (!isPassword) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }

        const token = await user.getJWT()

        res.cookie("token", token, {
            maxAge: 60 * 60 * 1000
        })

        return res.status(200).json({
            message: `${user.firstName}, you have logged in successfully`
        })

    } catch (err) {
        console.error("Login error:", err.message)

        return res.status(500).json({
            message: "Internal server error"
        })
    }
})

authRouter.post("/logout", userAuth, async(req, res)=>{
    const loggedInUser = req.user
    res.cookie("token", null),{
        expires: new Date(Date.now())
    }
    res.status(201).json({
        message: `${loggedInUser.firstName}, is loggedout successfully`
    })
})
module.exports = authRouter