const validator = require("validator")

const signupValidation = (req)=>{
    const {firstName, email, password, lastName} = req.body
    if(typeof firstName !== "string" || !firstName.trim()){
        throw new Error("Invalid firstname: ")
    }else if (
    lastName !== undefined &&
    (typeof lastName !== "string" || !lastName.trim())
) {
    throw new Error("Invalid last name")
}else if(typeof email !== "string" ||
    !validator.isEmail(email.trim())){
        throw new Error("Invalid Email: " + email)
    }else if(typeof password !== "string" ||
    !validator.isStrongPassword(password)){
        throw new Error("Enter Strong password: ")
    }
}

const validateProfileEdit = (req)=>{
    const allowedFields = [
        "firstName", 
        "lastName", 
        "photoUrl"
    ]
    const isEditAllowed = Object.keys(req.body).every((field)=> allowedFields.includes(field))
    return isEditAllowed
}

module.exports = {signupValidation, validateProfileEdit}