import mongoose from "mongoose";

const EmployeeSchema=new mongoose.Schema({
    name:{type: String, required: true, default: "name undefined"},
    salary:Number,
    language:String,
    city:String,
    ismanager:Boolean
})

export const Employee = mongoose.model('Employee',EmployeeSchema);