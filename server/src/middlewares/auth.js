const jwt = require("jsonwebtoken")
const User = require("../models/user")
const userAuth = async(req, res, next )=>{
    try{
const {token} = req.cookies
if(!token){
    throw new Error("Invalid token!!!")
}
const decodedObj = await jwt.verify(token, process.env.JWT_SCRETE)
const id = decodedObj.userId
const user = await User.findById(id)
if(!user){
    throw new Error("User not founded")
}
req.user = user
next()
    }catch(err){
res.status(401).json({
    message: err.message
})
    }
}

module.exports = userAuth