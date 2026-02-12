import Department from "../models/Department.js";


const getDepartments= async (req,res)=>{
    try {
        const departments = await Department.find()
        return res.status(200).json({success:true , department:departments})
    } catch (error) {
        return res.status(500).json({success:false, error:"Get department server error"})
    }
}
const addDepartment =  async (req,res) =>{
    try {
        const{clg_name,dep_name, section} = req.body;
        const newDep = new Department({
            clg_name,
            dep_name,
            section
        })

        await newDep.save()
        return res.status(200).json({success:true, department: newDep})
    } catch (error) {
        return res.status(500).json({success:false, error:"add department server error"})
        
    }

}
const getDepartment = async (req,res) =>{
    try {
        const {id}= req.params;
        const department = await Department.findById({_id: id})
        return res.status(200).json({success:true , department:department})
    } catch (error) {
        return res.status(500).json({success:false, error:"Get department server error"})
    }
}

const updateDepartment = async (req,res) =>{
    try {
        const {id}= req.params;
        const {dep_name, clg_name, section} = req.body
        const updateDep = await Department.findByIdAndUpdate({_id: id},{
             dep_name,
             clg_name,
             section
        })
        return res.status(200).json({success:true , department:updateDep})
    } catch (error) {
        return res.status(500).json({success:false, error:"Edit department server error"})
    }

}

// Delete Department//

const deleteDepartment = async (req,res) =>{
    try {
        const {id}= req.params;
        
        const deletedep = await Department.findByIdAndDelete({_id: id})
        return res.status(200).json({success:true , department:deletedep})
    } catch (error) {
        return res.status(500).json({success:false, error:"Delete department server error"})
    }


}



export{addDepartment, getDepartments , getDepartment, updateDepartment, deleteDepartment}