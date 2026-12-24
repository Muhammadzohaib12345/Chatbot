const {validateProfileEdit} = require("../utils/validator")

const getProfile = async(req, res)=>{
       try{
const user = req.user
res.status(200).json({
    data: user
})
    }catch(err){
res.status(400).json({
    message:   `Error  ${err.message}`
})
    }
}

const editProfile = async(req, res)=>{
    try{
if(!validateProfileEdit(req)){
    return res.status(400).json({
        message: "Invalid edit request"
    })
}
const loggedInUser = req.user
Object.keys(req.body).forEach((key)=>(loggedInUser[key]=req.body[key]))
 await loggedInUser.save()
 res.status(200).json({
    message: `${loggedInUser.firstName}, your profile is updated`, 
    data: {
    firstName: loggedInUser.firstName,
    lastName: loggedInUser.lastName,
    email: loggedInUser.email,
    photoUrl: loggedInUser.photoUrl
}
 })
} catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message
            })
        }
 console.error("Profile edit error:", err.message)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

module.exports = {getProfile, editProfile}