import express, { json } from "express"
import route from "./router/studentroute.js"
import emroute from "./router/employeeroute.js"
import courseroute from './router/courseroute.js'
import bookroute from './router/bookroute.js'
import orroute from "./router/orderroute.js"
import proute from "./router/productroute.js"
import froute from "./router/feedbackroute.js"

const app=express()
const port=8000

app.use(json())
app.use("/register",route)
app.use("/employee",emroute)
app.use("/course",courseroute)
app.use("/book",bookroute)
app.use('/order',orroute)
app.use("/product",proute)
app.use('/feedback',froute)
app.use('/addfeedback',froute)



app.listen(port,()=>{
    console.log("App is listening to the port:",port)
})