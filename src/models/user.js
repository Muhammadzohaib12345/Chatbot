const mongoose = require("mongoose")
const {Schema} = require('mongoose')
const validator = require("validator") 
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 20,
        trim: true
    },
    lastName: {
        type: String,
        default: "",
        maxLength: 20,
        trim: true,
        validate(value){
            if(value !== "" && value.length<2){
                throw new Error("Last name must be 2 character long")
            }
        }
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Enter valid email: " + value)
            }
        }
    },
    password: {
        type: String,
        select: false, 
        required: true
    },
    photoUrl: {
        type: String,
        default: "https://geographyandyou.com/images/user-profile.png",
        validate(value){
            if (!validator.isURL(value)){
                throw new Error("Invalid URL: " + value)
            }
        }
    }

}, {
    timestamps: true
})

userSchema.methods.getJWT = async function(){
    const user = this
    const token = await jwt.sign({userId: user._id}, process.env.JWT_SCRETE, {expiresIn: "1h"})
    return token
}

userSchema.methods.validatePassword = async function(passwordInputByUser){
    const user = this 
    const passwordHash = user.password
    const isPassword = await bcrypt.compare(passwordInputByUser, passwordHash)
    return isPassword
}
const User = mongoose.model("User", userSchema)
module.exports = User