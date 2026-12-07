import { Router } from "express"
const froute=Router()
froute.get('/',(req,res)=>{
    res.send("Send your feedback")
})
froute.post('/',(req,res)=>{
    try{
        const {studentname,coursename,feedback_msg}=req.body
        res.status(201).send("Feedback submitted successfully")
        console.log("Student name:",studentname)
        console.log("Course name:",coursename)
        console.log("feedback:",feedback_msg)

    }
    catch (error){
        console.log(error)
    }
})
export default froute