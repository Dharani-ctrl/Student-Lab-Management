import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { columns, StudentButtons } from "../../utils/StudentHelper";
import DataTable from "react-data-table-component";

const List = () => {
  const [students, setStudents] = useState([]);
  const [studLoading, setStudLoading] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      setStudLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/api/student", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          
        });
        console.log(response.data);
        
        

        if (response.data.success) {
          const data = response.data.students.map((stud, index) => ({
            _id: stud._id,
            sno: index + 1,
            dep_name: stud.department?.dep_name|| "N/A", // ✅ Ensure it's correctly mapped
            name: stud.userId?.name || "No Name",
            dob: stud.dob ? new Date(stud.dob).toLocaleDateString() : "No DOB",
            profileImage: <img width={40} className="rounded-full" src={`http://localhost:5000/${stud.userId?.profileImage|| "default.jpg"}`} /> ,
            action: (<StudentButtons _id={stud._id} />),
          }));
          
          setStudents(data)
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
        console.log('Server Error:', error);
      } finally {
        setStudLoading(false);
      }
    };
    fetchStudents();
   
  }, []);
  return (
    <div className="p-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold">Manage Students</h3>
      </div>
      <div className="flex justify-between items-center">
        <input type="text" placeholder="Search Department" className="px-4 py-0.5 border" />
        <Link to="/admin-dashboard/add-student" className="px-4 py-1 bg-blue-600 rounded text-white">
          Add New Student
        </Link>
      </div>
      <div>
        {studLoading ? (
          <p>Loading students...</p>
        ) : (
          <DataTable columns={columns} data={students} />
        )}
      </div>
      
    </div>
  );  
};

export default List;
