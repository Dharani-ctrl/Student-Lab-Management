import { useNavigate } from "react-router-dom"
import { Link } from 'react-router-dom';
import axios from "axios";
// eslint-disable-next-line react-refresh/only-export-components
export const columns = [
    {
        name : "S.No",
        selector: (row)=> row.sno 
    },
    {
        name : "Department Name",
        selector : (row)=> row.dep_name,
        sortable: true
    },
    {
        name : "Action",
        selector : (row)=> row.action
    },
]
// eslint-disable-next-line react/prop-types
export const DepartmentButtons = ({_id, onDepartmentDelete})=>{
    const navigate = useNavigate()
    const handleDelete = async (id)=>{
        const confirm = window.confirm("Do you want to Delete ?")
        if(confirm) {
        try {
            
            const response = await axios.delete(`http://localhost:5000/api/department/${id}`, {
              headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
              },
            });
    
            if (response.data.success) {
              onDepartmentDelete(id)
            }
          } catch (error) {
            if (error.response && !error.response.data.success) {
              alert(error.response.data.error);
            }
            console.log('Server Error:', error);
          }
        
        }
    }
    return (
        <div className="flex space-x-3">
            <button className="px-3 py-1 bg-teal-600 text-white "
            onClick={()=> navigate(`/admin-dashboard/department/${_id}`)}
            
            ><Link  className="px-4 py-1 bg-teal-600 rounded text-white">
            Edit
          </Link></button>
            <button className="px-3 py-1 bg-red-600 text-white "
            onClick={() => handleDelete(_id)}
            
            ><Link  className="px-4 py-1 bg-red-600 rounded text-white">
            Delete
          </Link></button>
            
        </div>
    )
}