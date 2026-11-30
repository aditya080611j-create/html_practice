const express = require('express');
const app = express()
const port = 3000
const fs=require('fs')
app.use(express.static("public"))
 app.use((req,res,next) => {
    fs.appendFileSync("aditya.txt",`${Date.now()}is a ${req.method}`)
    console.log("this is a middleware");
    next()
 })

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/about', (req, res) => {
  res.send('Hello about!')
})
app.get('/contact', (req, res) => {
  res.send('Hello contact!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})