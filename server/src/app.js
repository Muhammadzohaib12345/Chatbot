require("dotenv").config()
const path = require("path")
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const connectDb = require("./config/database")
const authRouter = require("./routes/authRoute")
const profileRouter = require("./routes/profileRoutes")
const conversationRouter = require("./routes/conversationRoutes")
const messageRouter = require("./routes/messageRoute")

const app = express()
const PORT = process.env.PORT || 3000
const clientPath = path.join(__dirname, "../../client/dist")

app.set("trust proxy", 1)
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))

app.use("/api", authRouter)
app.use("/api", profileRouter)
app.use("/api", conversationRouter)
app.use("/api", messageRouter)

app.use(express.static(clientPath))

app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next()
    res.sendFile(path.join(clientPath, "index.html"))
})

connectDb()
    .then(() => {
        console.log("connected successfully")
        app.listen(PORT, () => console.log("server is running"))
    })
    .catch((err) => {
        console.error("Can't connect to cluster", err.message)
        process.exit(1)
    })