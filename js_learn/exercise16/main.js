import { Employee } from "./company/employee.js"
import mongoose from "mongoose";
let conn = await mongoose.connect("mongodb://localhost:27017/company")

document.getElementById("button").addEventListener("click",() => {
       const employee = new Employee({ name: "aditya", salary: 45000000, language: "cpp", city: "haryana", ismanager: true })
       employee.save();
   })