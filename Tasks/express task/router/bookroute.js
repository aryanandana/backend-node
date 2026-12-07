import { Router } from "express"
const bookroute=Router()
bookroute.post('/',(req,res)=>{
    try{
        const {book_title,author_name,price}=req.body
        res.status(201).send("Book Added successfully")
        console.log("Book Title:",book_title)
        console.log("Author name:",author_name)
        console.log("price:",price)

    }
    catch (error){
        console.log(error)
    }
})
export default bookroute