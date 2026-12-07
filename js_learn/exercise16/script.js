import { Employee } from "./company/employee.js"
import mongoose from "mongoose";
import express from "express";          
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let conn = await mongoose.connect("mongodb://localhost:27017/company")
const app = express()
const port = 3000

app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname,'index.html'))
   
    
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
