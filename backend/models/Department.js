import mongoose from 'mongoose'

const departmentSchema = new mongoose.Schema({
    clg_name: {type : String, required: true},
    dep_name: {type : String, required: true},
    section : {type : String},
    createdAt: {type : Date, default: Date.now},
    updatedAt: {type : Date, deafult: Date.now} 
})

const Department = mongoose.model("Department",departmentSchema)

export default Department;