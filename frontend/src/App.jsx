import {BrowserRouter, Routes , Route, Navigate} from 'react-router-dom'
//import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import PrivateRoutes from './utils/PrivateRoutes';
import RoleBaseRoutes from './utils/RoleBaseRoutes';
import AdminSummary from './components/dashboard/AdminSummary';
import DepartmentList from './components/department/DepartmentList';
import AddDepartment from './components/department/AddDepartment';
import Login from './pages/Login';
import EditDepartment from './components/department/EditDepartment';
import List from './components/students/List';
import Add from './components/students/Add';
import View from './components/students/View';
import Edit from './components/students/Edit';


function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login"/>}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path="/admin-dashboard" element={
          <PrivateRoutes>
            <RoleBaseRoutes requiredRole={["admin"]}>
              < AdminDashboard/>
            </RoleBaseRoutes>
          </PrivateRoutes>
          
          }>
            

            <Route index element={<AdminSummary />}></Route>
            <Route path="/admin-dashboard/departments" element={<DepartmentList />}></Route>
            <Route path="/admin-dashboard/add-new-department" element={<AddDepartment />}></Route>
            <Route path="/admin-dashboard/department/:id" element={<EditDepartment />}></Route>

            
            <Route path="/admin-dashboard/students" element={<List />}></Route>
            <Route path="/admin-dashboard/add-student" element={<Add />}></Route>
            <Route path="/admin-dashboard/student/:id" element={<View />}></Route>
            <Route path="/admin-dashboard/student/edit/:id" element={<Edit />}></Route>


          
            </Route>
            
            
            

        <Route path="/student-dashboard" element={<StudentDashboard/>}></Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
