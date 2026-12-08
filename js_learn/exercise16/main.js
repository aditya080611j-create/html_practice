const express = require('express');
const mongoose = require('mongoose');
const Employee = require("./models/Employee")
const ejs = require('ejs');
const app = express()
const port = 3000

mongoose.connect('mongodb://127.0.0.1:27017/company');

// a random number generator that picks from an array for feeding the data

app.set('view engine', 'ejs');

app.get('/', (req, res) => {

    res.render('index');
})
app.get('/generate', async(req, res) => {
    //logic
    await Employee.deleteMany({});
    for (let index = 0; index < 10; index++) {
        let e =  await Employee.create({
            name: "Harry",
            salary: 45000000,
            language: "Python",
            city: "New York",
            isManager: true
        })
        e.save();
    }
    res.render('index');
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})