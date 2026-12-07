import { Router } from "express"
const emroute=Router()
emroute.post('/',(req,res)=>{
    try{
        const {employee_name,employee_id,department}=req.body
        res.status(201).send("Employee Added")
        console.log("Employee name:",employee_name)
        console.log("Employee ID:",employee_id)
        console.log("Department:",department)

    }
    catch (error){
        console.log(error)
    }
})
export default emroute