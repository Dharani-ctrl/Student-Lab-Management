import { useEffect, useState } from "react"
import { fetchDepartments } from "../../utils/StudentHelper"
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate()
  const [departments, setDepartments] = useState([])
  const [formData , setFormData] = useState({
  name: "",
  email: "",
  password: "",
  studentID: "",
  dob: "",
  gender: "",
  state: "",
  designation: "",
  department: "",
  fees: "",
  role: "",
  image: null
  })
  console.log("Form Data:", formData)



  useEffect(() => {
  const getDepartments = async () => {
    try {
      const response = await fetchDepartments();
      console.log("Raw API Response:", response); // Ensure response is correct
      
      if (Array.isArray(response)) {
        setDepartments(response); // ✅ Update state correctly
        console.log("Extracted Departments:", response);
      } else {
        console.warn("Unexpected API response format:", response);
        setDepartments([]); // Prevent breaking UI if unexpected format
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
      setDepartments([]); // Ensure state doesn't break UI
    }
  };

  getDepartments();
}, []);


  const handleChange = (e)=>{
    const {name,value, files}= e.target;
    if(files){
      setFormData((prevData) =>({...prevData, [name]: files[0]}))
    } else{
      setFormData((prevData) =>({...prevData, [name]: value}))
    }
  }

  const handleSubmit = async (e)=>{
    e.preventDefault()

    const formDataObj = new FormData()
    Object.keys(formData).forEach((key)=>{
      formDataObj.append(key, formData[key])
    })
    console.log("Submitting Data:" ,Object.fromEntries(formDataObj.entries()))
    console.log("Form Data Object", formDataObj)
    
    try {
      const response = await axios.post("http://localhost:5000/api/student/add", formDataObj, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
          "Content-Type": "multipart/form-data",
        },
        
      });
      console.log(response)
  

      if (response.data.success) {
          alert("Student added successfully!");
          navigate("/admin-dashboard/students");
      }
  } catch (error) {
      if (error.response && !error.response.data.success)
          alert(error.response.data.error);
      console.log("Server Error:", error);
  }

  }
  return (
    <div className="max-w-4x1 mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
      <h2 className="text-2x1 font-bold mb-6 "> Add new Student</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input 
                type="text"
                name="name"
                onChange={handleChange}
                placeholder="Enter Name"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Email*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input 
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="Enter College Email"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Password*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="********"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Student ID*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Student ID</label>
              <input 
                type="text"
                name="studentID"
                onChange={handleChange}
                placeholder="Student ID"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Date Of Birth*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
              <input 
                type="date"
                name="dob"
                onChange={handleChange}
                placeholder="DOB"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Gender*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select 
                name="gender"
                onChange={handleChange}
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md" 
                required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                
                </select>
           </div>
          {/* State*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">State</label>
              <select 
                name="state"
                onChange={handleChange}
                placeholder="State"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md" 
                required
                >
                  <option value="">Select State</option>
                  <option value="tamilnadu">TamilNadu</option>
                  <option value="kerala">Kerala</option>
                </select>
           </div>
          {/* Designation*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Designation</label>
              <input 
                type="text"
                name="designation"
                onChange={handleChange}
                placeholder="Designation"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Department*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Department</label>
              <select 
                name="department"
                onChange={handleChange}
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md" 
                required
                >
                  <option value="">Select Department</option>
                  
                  {/* <option value="cse">CSE</option>
                  <option value="aids">AIDS</option>
                  <option value="eee">EEE</option>
                  <option value="mech">MECH</option>
                  <option value="agri">AGRI</option>
                  <option value="ece">ECE</option>
                  <option value="bme">BME</option>
                  <option value="civil">CIVIL</option>
                  <option value="cse(cyber)">CSE(CYBER)</option>  */}
                  {console.log("Departments Data:", departments)}
                  {departments.length > 0 ? (
                  departments.map((dep) => (
                 <option key={dep._id} value={dep._id}>
                {dep.dep_name}
                 </option>
                  ))
                  ) : (
                <option disabled>No departments found</option>
                )}

                  
                </select>
           </div>
          {/* Fees*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Fees</label>
              <input 
                type="number"
                name="fees"
                onChange={handleChange}
                placeholder="Fees"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          {/* Role*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Role</label>
              <select 
                name="role"
                onChange={handleChange}
                placeholder="Role"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md" 
                required
                >
                  <option value="role">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="student">Student</option>
                </select>
           </div>
          {/* Image Upload*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Upload Image</label>
              <input 
                type="file"
                name="image"
                onChange={handleChange}
                placeholder="Upload Image"
                accept="image/*"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>

        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          
          Add Student
        </button>
      </form>
    </div>
  )
}

export default Add