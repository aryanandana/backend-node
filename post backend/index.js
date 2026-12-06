import express, { json } from "express"
import route from "./router/userroute.js"

const app=express()
const port=8000

app.use(json())
app.use('/user',route)
app.listen(port,()=>{
    console.log("app is listening to the port",port)
})