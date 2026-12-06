import { Router } from "express"
import bcrypt from "bcrypt"

const route = Router()
const user = new Map()

route.post('/signup', async (req, res) => {
    try {

        const { username, email, password } = req.body

        if (!username || !email || !password) {
            res.status(400).json({ msg: "Please enter all field" })
        }
        console.log("username:",username)
        try {
            const newpassword = await bcrypt.hash(password, 10)
            console.log("Hashed password:", newpassword)
            if (user.get(username)) 
            {
                console.log("user exist");
                res.status(400).send("user exist")
            }
            else {
                user.set(username, {
                    username,
                    email,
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

route.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body

        const result = user.get(username)
        if (!result) {
            return res.status(400).json({ msg: "User not found" })
        }  
        const valid = await bcrypt.compare(password, result.newpassword)

        if (valid) {
            res.status(200).json({ msg: "Login Successfully" })
        }
        else {
            res.status(401).json({ msg: "Invalid Password" })
        }

    }
    catch (error) {
       console.log(error);
       
    }
})
export default route