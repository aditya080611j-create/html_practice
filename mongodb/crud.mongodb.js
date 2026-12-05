use("crudDb")

db.createCollection("courses")

// db.courses.insertOne({
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// })
// db.courses.insertMany([
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
//  {
//     name:"aditya learning mongo",
//     price:0,
//     assignments:13
// },   
// ])

// let a=db.courses.find({price:0})
// console.log(a.count());

// let b=db.courses.findOne({price:0})
// console.log(b);


//update
// db.courses.updateOne({price:0},{$set:{price:100}})
// db.courses.updateMany({price:0},{$set:{price:100}})


//delete
db.courses.deleteMany({price:100})