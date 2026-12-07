import { Router } from "express"
const sturoute=Router()
sturoute.post("/",(req,res)=>{
    try{
        const {student_name,email,course}=req.body
        res.status(201).send("Registered successfully")
        console.log("Student Name:",student_name)
        console.log("Email:",email)
        console.log("Course:",course)

    }
    catch(error){
        res.send("error")
    }
})
export default sturoute