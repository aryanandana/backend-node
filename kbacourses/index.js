import express, { json } from "express"
import route from "./router/route.js"
import dotenv from "dotenv"
import admin from "./router/adminroute.js"
import { authenticate } from "./Middleware/auth.js"
const app=express()
dotenv.config()
app.use(json())
app.use('/',route)
app.use('/',authenticate,admin)

app.listen(process.env.PORT,()=>{
    console.log("port is listening to port no:",process.env.PORT)
})