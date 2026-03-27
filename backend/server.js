const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")
const app=express()
const port=5000

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/students_db")
.then(()=>{
    console.log("Connected to MongoDB")
})
.catch(err=>console.log(err))

const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    email:String
})
const Student=mongoose.model("student",studentSchema)

app.post("/api/students/add",async(req,res)=>{
    const student=new Student({
        name:req.body.name,
        age:req.body.age,
        email:req.body.email
    })
    try{
        await student.save()
        res.send("Student saved successfully")
    }
    catch(err){
        console.log(err)
    }
})


app.get("/api/students",async(req,res)=>{
    try{
        const students=await Student.find()
        res.send(students)
    }
    catch(err){
        console.log(err)
    }
})

app.get("/",(req,res)=>{
    res.send("Hello World")
})  

app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`)
})