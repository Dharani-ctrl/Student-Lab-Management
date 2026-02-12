import { useParams } from "react-router-dom"
import axios from "axios";
import { useState, useEffect } from "react";

const View = () => {
    const {id} = useParams()
    const [student, setStudent] = useState(null);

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

  return (
    <> {student ? (
    <div className="max-w-3x1 mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
        <h2 className="text-2x1 font-bold mb-8 text-center">Student Deatails</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div >
                <img 
                    src={`http://localhost:5000/${student.userId.profileImage}`} 
                    className="rounded-full border w-72"
                />
            </div>
            <div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">Name:</p>
                    <p className="font-medium">{student?.userId?.name || "N/A"}</p>

                </div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">Student ID:</p>
                    <p className="font-medium">{student.studentID}</p>  

                </div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">Date of Birth:</p>
                    <p className="font-medium">{new Date(student.dob).toLocaleDateString()}</p>
                </div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">Gender:</p>
                    <p className="font-medium">{student.gender}</p>
                </div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">Department:</p>
                    <p className="font-medium">{student.department.dep_name}</p>
                </div>
                <div className="flex space-x-3 mb-5">
                    <p className="text-lg font-bold">State:</p>
                    <p className="font-medium">{student.state}</p>
                </div>
                
            </div>
        </div>
        
    </div>
    ): <div>Loading... </div> } </>
  )
}

export default View