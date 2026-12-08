const mongoose = require('mongoose');
const { Schema } = mongoose;

const employeeSchema = new Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean 
});
const Employee = mongoose.model('Employee', employeeSchema);
module.exports=Employee;