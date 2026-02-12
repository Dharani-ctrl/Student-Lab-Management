import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

// eslint-disable-next-line react-refresh/only-export-components
export const columns = [
  {
      name : "S.No",
      selector: (row)=> row.sno ,
      width: "70px"
  },
  {
      name : "Name",
      selector : (row)=> row.name,
      sortable: true,
      width: "130px"
  },
  {
      name : "Image",
      selector : (row)=> row.profileImage,
      width: "70px"
      
  },
  {
      name : "Department",
      selector : (row)=> row.dep_name,
      width: "120px"
      
  },
  {
      name : "DOB",
      selector : (row)=> row.dob,
      sortable: true,
      width: "130px"
  },
  {
      name : "Action",
      selector : (row)=> row.action,
      center:"true"
  },
]



// eslint-disable-next-line react-refresh/only-export-components
export const fetchDepartments = async () => {
  try {
    const response = await axios.get("http://localhost:5000/api/department", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    console.log("API Response:", response.data); // Debugging

    // Ensure we return the correct department array
    if (response.data.success && Array.isArray(response.data.department)) {
      return response.data.department;
    } else {
      console.warn("Invalid department data:", response.data);
      return [];
    }
  } catch (error) {
    console.error("Error fetching departments:", error);

    if (error.response && !error.response.data.success) {
      alert(error.response.data.error);
    }
    
    return []; // Ensure an empty array is returned to prevent errors in UI
  }
};




// eslint-disable-next-line react/prop-types
export const StudentButtons = ({_id})=>{
  const navigate = useNavigate()
  
  return (
      <div className="flex space-x-3">
          <button className="px-3 py-1 bg-teal-600 text-white "
          onClick={()=> navigate(`/admin-dashboard/student/${_id}`)}
          
          ><Link  className="px-4 py-1 bg-teal-600 rounded text-white">
          View
        </Link></button>
          <button className="px-3 py-1 bg-red-600 text-white "
          onClick={()=> navigate(`/admin-dashboard/student/edit/${_id}`)}
          ><Link  className="px-4 py-1 rounded text-white"
          

          >
          Edit
        </Link></button>
          <button className="px-3 py-1 bg-yellow-600 text-white "
          
          ><Link  className="px-4 py-1 bg-yellow-600 rounded text-white">
          Fees
        </Link></button>
          <button className="px-3 py-1 bg-red-600 text-white "
          
          ><Link  className="px-4 py-1 bg-red-600 rounded text-white">
          Leave
        </Link></button>
          
      </div>
  )
}
