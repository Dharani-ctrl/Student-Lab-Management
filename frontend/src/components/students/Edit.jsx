import { useEffect, useState } from "react"
import { fetchDepartments } from "../../utils/StudentHelper"
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const navigate = useNavigate()
  const {id}=useParams()
  const [departments, setDepartments] = useState(null)
  const [student, setStudent] = useState(null)
 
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



  useEffect(() => {
    const fetchStudent = async () => {
          
        try {
          const response = await axios.get(`http://localhost:5000/api/student/${id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });
          console.log("fetched Student Data:", response.data);
         
  
          if (response.data.success) {
            setStudent(response.data.student)
          }
        } catch (error) {
          if (error.response && !error.response.data.success) {
            alert(error.response.data.error);
          }
          console.log('Server Error:', error);
        } 
      };
      fetchStudent();
// eslint-disable-next-line react-hooks/exhaustive-deps
}, []);


  const handleChange = (e)=>{
    const {name,value, files}= e.target;
    if(files){
      // eslint-disable-next-line no-undef
      setFormData((prevData) =>({...prevData, [name]: files[0]}))
    } else{
      // eslint-disable-next-line no-undef
      setFormData((prevData) =>({...prevData, [name]: value}))
    }
  }

  const handleSubmit = async (e)=>{
    e.preventDefault()

    const formDataObj = new FormData()
    // eslint-disable-next-line no-undef
    Object.keys(formData).forEach((key)=>{
      // eslint-disable-next-line no-undef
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
    <> {departments && student ? (
    
    <div className="max-w-4x1 mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
      <h2 className="text-2x1 font-bold mb-6 "> Edit Student</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input 
                type="text"
                name="name"
                value={student.userId.name}
                onChange={handleChange}
                placeholder="Enter Name"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
         
          
          {/* State*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">State</label>
              <select 
                name="state"
                onChange={handleChange}
                value={student.stateStatus}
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
                value={student.designation}
                onChange={handleChange}
                placeholder="Designation"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>
          
          {/* Fees*/}
            <div>
              <label className="block text-sm font-medium text-gray-700">Fees</label>
              <input 
                type="number"
                name="fees"
                value={student.fees}
                onChange={handleChange}
                placeholder="Fees"
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
                required
              />
           </div>

           {/* Department*/}
           <div className="col-span-2">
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
          
          

        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          
          Add Student
        </button>
      </form>
    </div>
    ): <div>Loading....</div> } </>
  )
}

export default Edit;