import { Router } from "express"
const courseroute=Router()
courseroute.post('/',(req,res)=>{
    try{
        const {course_name,duration,fee}=req.body
        res.status(201).send("Course Added")
        console.log("Course name:",course_name)
        console.log("Duration:",duration)
        console.log("Fee:",fee)

    }
    catch (error){
        console.log(error)
    }
})
export default courseroute