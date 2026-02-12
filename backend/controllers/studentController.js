import multer from "multer"
import Student from "../models/student.js"
import User from "../models/User.js"
import bcrypt from 'bcrypt'
import path from "path"



const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null,"public/uploads")
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({storage: storage})

const addStudent = async (req,res)=>{
    try {
        console.log("Recieved  Data ", req.body)
        console.log("Recieved File:", req.file);
        
    
    const {
        name,
        email,
        studentID,
        dob,
        gender,
        state,
        department,
        designation,
        fees,
        password,
        role,
    } = req.body;

    const user = await User.findOne({email : req.body.email})
    if(user){
        return res.status(400).json({success:false,error: "User Already Registerd in Student"})
    }
    const hashPassword = await bcrypt.hash(password,10)

    const newUser = new User({
        name,
        email,
        password: hashPassword,
        role,
        profileImage: req.file ? req.file.filename:""
    })

     const savedUser = await newUser.save();
    console.log("User Created:", savedUser)
    //const savedUser = await newUser.save()
    console.log("Creating Student...")

    const newStudent = new Student ({
        userId: savedUser._id,
        studentID,
        dob,
        gender,
        state,
        designation,
        department,
        fees
    })
    await newStudent.save();
    console.log("Student Created SuccessFully");
  
    

    return res.status(200).json({success: true, message: "Student Created"})
    }catch(error){
        console.log(error.message)
        return res.status(500).json({success: false, error : " Server Error in adding Stduent"})

    } 
    
}

// Get Students Pages Display Student List 

const getStudents = async (req, res)=>{
    try {
        const students = await Student.find().populate('userId', {password: 0}).populate("department")
        return res.status(200).json({success:true ,students: students})
    } catch (error) {
        return res.status(500).json({success:false, error:"Get Students server error"})
    }

}
// GET SINGLE STUDENT
const getStudent = async (req, res)=>{
    const {id} = req.params;
    try {
        const student = await Student.findById({_id:id}).populate('userId', {password: 0}).populate("department")
        return res.status(200).json({success:true ,student: student})
    } catch (error) {
        return res.status(500).json({success:false, error:"Get Students server error"})
    }

}

export {addStudent , upload, getStudents , getStudent}