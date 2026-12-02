import express, { json } from "express"
import route from "./router/userroute.js"

const app=express()
const port=8000

app.use(json())
app.use('/user',route)
app.get("/",(req,res)=>{
    res.send("Welcome to the class")
    console.log("welcome")
})

app.get("/aboutus",(req,res)=>{
    res.send("Welcome to the about us page")
    console.log("about")
})



app.get("/trial",(req,res)=>{
    res.send("This is a trial")
    console.log("trial")
})



app.listen(port,()=>{
    console.log("app is listening to the port",port)
})