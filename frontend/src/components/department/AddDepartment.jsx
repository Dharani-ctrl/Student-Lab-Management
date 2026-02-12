import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddDepartment = () => {
    const [department, setDepartment] = useState({
        clg_name: '',
        dep_name: '',
        section: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartment({ ...department, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/department/add', department, {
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
    };

    return (
        <div className="max-w-3x1 mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
            <h2 className="text-2x1 font-bold mb-6">Add Department</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="clg_name" className="text-sm font-medium text-gray-700">College Name</label>
                    <input 
                        type="text" 
                        name="clg_name" 
                        onChange={handleChange}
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
                        placeholder="Enter Department" 
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md" 
                    />
                </div>
                <div>
                    <label> Section: </label>
                    <select 
                        name="section" 
                        onChange={handleChange} 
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
                    Add Department
                </button>
            </form>
        </div>
    );
};

export default AddDepartment;
