import { Router } from "express"
const orroute=Router()
orroute.post('/',(req,res)=>{
    try{
        const {customer_name,product_name,quantity,delivery_address}=req.body
        res.status(201).send("Order placed successfully")
        console.log("Customer name:",customer_name)
        console.log("Product name:",product_name)
        console.log("Quantity:",quantity)
        console.log("Delivery address:",delivery_address)

    }
    catch (error){
        console.log(error)
    }
})
export default orroute