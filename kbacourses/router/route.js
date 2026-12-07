import { Router } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const route = Router()
const user = new Map()

route.post('/signup', async (req, res) => {
    try {

        const { FirstName, LastName,UserName,Password,UserRole } = req.body

        if (!FirstName || !LastName || !UserName || !Password || !UserRole) {
            res.status(400).json({ msg: "Please enter all field" })
        }
        console.log("Username:",UserName)
        try {
            const newpassword = await bcrypt.hash(Password, 10)
            console.log("Hashed password:", newpassword)
            if (user.get(UserName)) 
            {
                console.log("user exist");
                res.status(400).send("user exist")
            }
            else {
                user.set(UserName, {
                    UserName,
                    FirstName,
                    LastName,
                    UserRole,
                    newpassword
                }
                )
                res.status(200).json({ msg: "Registered Successfully" })
            }

        }
        catch(error) {
            return res.status(500).json({ msg: "Something went wrong "})
         }
    }

    catch (error) {
        res.send(error)
    }
})

//Login

route.post('/login',async (req,res)=>{
    try{
        const {UserName,Password}=req.body
        const result=user.get(UserName)
        console.log(result);
        
        if(!result){
            return res.status(400).json({ msg: "User not found" })
        }
        const valid = await bcrypt.compare(Password, result.newpassword)
        if(valid){
            const token=jwt.sign({UserName,UserRole:result.UserRole},process.env.SECRETKEY,{expiresIn:'1h'})
            console.log(token)

            if(token){
                res.cookie('authToken',token,{
                    httpOnly:true
                })
                return res.send("Login Successfully.")
            }            
        }
        else {
            res.status(401).json({ msg: "Invalid Password" })
        }

    }
    catch(error){
        console.log(error);
        
    }
})








export default route