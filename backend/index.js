import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import departmentRouter from './routes/department.js'
import studentRouter from './routes/student.js'
import connectToDatabase from './db/db.js'
import dotenv from 'dotenv';
dotenv.config();
connectToDatabase();
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('public/uploads'))
app.use('/api/auth',authRouter)
app.use('/api/department',departmentRouter)
app.use('/api/student',studentRouter)
app.get('/api/auth/verify', async (req, res) => {
    try {
      const token = req.headers.authorization?.split(' ')[1]; // Ensure token is extracted correctly
      if (!token) {
        return res.status(401).json({ success: false, error: 'No token provided' });
      }
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
  
      res.json({ success: true, user });
    } catch (err) {
      console.error('Auth verification failed:', err);
      res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
  });

  app.post("/api/department/add", async (req, res) => {
    try {
      const { clg_name, dep_name, section } = req.body;

      if (!clg_name || !dep_name || !section) {
          return res.status(400).json({ success: false, error: "All fields are required!" });
      }

      // Create and save new department
      const newDepartment = newDepartment({ clg_name, dep_name, section });
      await newDepartment.save();

      res.status(201).json({ success: true, message: "Department added successfully", department: newDepartment });
  } catch (error) {
      console.error("Error adding department:", error);
      res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});


  


app.listen(process.env.PORT, ()=>{
    console.log(`Server is Running on Port ${process.env.PORT}`)
    console.log("Connected MongoDB", process.env.MONGODB_URL)
})