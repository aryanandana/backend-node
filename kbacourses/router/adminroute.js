import { Router } from "express";
const admin=Router()

const course=new Map()
admin.post('/course',(req,res)=>{
   try{
    const {CourseName,CourseId,CourseType,Description,Price}=req.body
    if(course.get(CourseName)){
        return res.send("Course already exist")
    }
    else{
        course.set(CourseName,{
            CourseId,
            CourseType,
            Description,
            Price
        })
        return res.send("Course added Successfully")
    }

   }
   catch(error){
    console.log(error);
    
   }
})

export default admin