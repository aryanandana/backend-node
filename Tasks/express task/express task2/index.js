import express, { json } from "express"
import dotenv from "dotenv"
import register from "./router/registerroute.js"
const app=express()
dotenv.config()
app.use(json())
app.use('/',register)
app.listen(process.env.PORT,()=>{
    console.log("Port is listening to the port number",process.env.PORT)

})