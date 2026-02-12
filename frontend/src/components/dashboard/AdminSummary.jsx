import {  FaBookReader, FaBuilding,  FaChartLine, FaCheckCircle, FaFileAlt, FaHourglassHalf, FaTimesCircle, FaUsers, FaUsersCog } from "react-icons/fa"
import SummaryCard from "./SummaryCard"


const AdminSummary = () => {
  return (
    <div className="p-6">
        <h3 className="text-2x1 font-bold">Dashboard Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            < SummaryCard icon={<FaUsers />} text= "Total Students" number={62} color="bg-blue-600"/>
            < SummaryCard icon={<FaUsersCog />} text= "Total Faculty Members" number={60} color="bg-yellow-600"/>
            < SummaryCard icon={<FaBuilding />} text= "Total Department" number={13} color="bg-red-600"/>
            < SummaryCard icon={<FaBookReader />} text= "Total Subjects" number={10} color="bg-teal-600"/>
            < SummaryCard icon={<FaChartLine />} text= "Total Attendance Records" number={0} color="bg-green-600"/>
        </div>
        
        <div className="p-6">
            <h4 className=" text-center text-2x1 font-bold">Leave Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            < SummaryCard icon={<FaFileAlt />} text= "Leave Applied" number={10} color="bg-blue-600"/>
            < SummaryCard icon={<FaCheckCircle />} text= "Leave Approved" number={6} color="bg-green-600"/>
            < SummaryCard icon={<FaHourglassHalf />} text= "Leave Pending" number={1} color="bg-red-600"/>
            < SummaryCard icon={<FaTimesCircle />} text= "Leave Rejected" number={8} color="bg-teal-600"/>
            < SummaryCard icon={<FaChartLine />} text= "Total Leaves" number={50} color="bg-yellow-600"/>

            </div>
        </div>
    </div>
  )
}

export default AdminSummary