require("dotenv").config()
const express = require("express")
const connectDb = require("./config/database")
const authRouter = require("./routes/authRoute")
const cookieParser = require("cookie-parser")
const profileRouter = require("./routes/profileRoutes")
const converstaionRouter = require("./routes/conversationRoutes")
const conversationRouter = require("./routes/conversationRoutes")
const app = express()

app.use(express.json())
app.use(cookieParser())


app.use("/", authRouter)
app.use("/", profileRouter)
app.use("/", conversationRouter)
connectDb() 
.then(()=>{
    console.log("connected successfully")
    app.listen(3000, ()=>{
    console.log("server is running")
})
})
.catch(err =>{
    console.error("Can't connect to cluster")
})
