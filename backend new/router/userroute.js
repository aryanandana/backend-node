import { Router } from "express"

const route=Router()
route.get('/',(req,res)=>{
    res.send("Routing")
})

route.post('/signup',(req,res)=>{
    try{
     const {username,email,password}=req.body
    //  res.status(201).json({msg:"signup successfully"})
     res.status(201).send("signup successfully")


    }
    catch (error){
        res.send(error)
    }
})


export default route