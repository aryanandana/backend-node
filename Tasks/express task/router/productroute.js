import { Router } from "express"
const proute=Router()
proute.get('/',(req,res)=>{
    try{
        const product = {
        productName: "Laptop",
        price: 50000,
        quantity: 10
    }
    res.json(product)

    }
    catch (error){
        console.log(error)
    }
})
export default proute