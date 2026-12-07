import { Router } from "express"
import bcrypt from "bcrypt"
const register=Router()
const details=new Map()
register.post('/registerStudent',async (req,res)=>{
    try{
        const {StudentName,Studentid,Email,Password}=req.body
        const id=details.get(Studentid)
        if(id){
            return res.send("Student already registered")
        }
        
        try{
            const NewPassword= await bcrypt.hash(Password,10)
            console.log("Hashed password:", NewPassword)

            details.set(Studentid,{
                StudentName,
                Email,
                NewPassword
            })
            res.status(200).json({ msg: "Student registered successfully" })
        }
        catch(error){
            return res.status(500).json({ msg: "Something went wrong "})
        }
        

    }
    catch(error){
        console.log(error);
        
    }
})

//Login
register.post('/studentLogin',async (req,res)=>{
    try{
       const {Studentid,Password}=req.body
       const id=details.get(Studentid)
       if(!id){
        return res.status(400).json({ msg: "Student not found" })
       }
        const valid = await bcrypt.compare(Password,id.NewPassword)
         if(valid){
           return res.send("Login Successfully.")           
        }
        else {
            res.status(401).json({ msg: "Invalid Password" })
        }

    }
    catch(error){
        console.log(error)
    }
})
export default register