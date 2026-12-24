require("dotenv").config()
const express = require("express")
const connectDb = require("./config/database")
const authRouter = require("./routes/authRoute")
const cookieParser = require("cookie-parser")
const profileRouter = require("./routes/profileRoutes")
const conversationRouter = require("./routes/conversationRoutes")
const messageRouter = require("./routes/messageRoute")
const cors = require("cors")
const app = express()


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


app.use("/", authRouter)
app.use("/", profileRouter)
app.use("/", conversationRouter)
app.use("/", messageRouter)
connectDb() 
.then(()=>{
    console.log("connected successfully")
    app.listen(3000, ()=>{
    console.log("server is running")
})
})
.catch(err =>{
    console.error("Can't connect to cluster", err.message)
    process.exit(1)
})
