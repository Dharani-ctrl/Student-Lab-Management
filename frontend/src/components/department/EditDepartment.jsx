import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

const EditDepartment = () => {
    const {id}= useParams()
    const navigate = useNavigate()
    const [department, setDepartment]= useState([])
    const [deploading, setDepLoading] = useState(false)
    useEffect(() => {
        const fetchDepartments = async () => {
          setDepLoading(true);
          try {
            const response = await axios.get(`http://localhost:5000/api/department/${id}`, {
              headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
              },
            });
    
            if (response.data.success) {
              setDepartment(response.data.department)
            }
          } catch (error) {
            if (error.response && !error.response.data.success) {
              alert(error.response.data.error);
            }
            console.log('Server Error:', error);
          } finally {
            setDepLoading(false);
          }
        };
        fetchDepartments();
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);


      const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartment({ ...department, [name]: value });
    };
    


    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:5000/api/department/${id}`, department, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('token')}`,
                    "Content-Type": "application/json"
                }
            });

            if (response.data.success) {
                alert("Department added successfully!");
                navigate("/admin-dashboard/departments");
            }
        } catch (error) {
            if (error.response && !error.response.data.success)
                alert(error.response.data.error);
            console.log("Server Error:", error);
        }
    }

  return (
    <> {deploading ? <div>Loading...</div> : 
    <div className="max-w-3x1 mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
            <h2 className="text-2x1 font-bold mb-6">Edit Department</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="clg_name" className="text-sm font-medium text-gray-700">College Name</label>
                    <input 
                        type="text" 
                        name="clg_name" 
                        onChange={handleChange}
                        value={department.clg_name}
                        placeholder="Enter College" 
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md" 
                    />
                </div>
                <div>
                    <label htmlFor="dep_name">Department Name</label>
                    <input 
                        type="text" 
                        name="dep_name"
                        onChange={handleChange}
                        value={department.dep_name}
                        placeholder="Enter Department" 
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md" 
                    />
                </div>
                <div>
                    <label> Section: </label>
                    <select 
                        name="section" 
                        onChange={handleChange} 
                        value={department.section}
                        id="section" 
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                    >
                        <option value="">Select Section</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                    </select>
                </div>
                <button 
                    type="submit" 
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Edit Department
                </button>
            </form>
        </div>
        } </>
    
  )
}

export default EditDepartment