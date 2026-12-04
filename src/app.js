const express = require("express")
const connectDb = require("./config/database")
const app = express()
app.use(express.json())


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
