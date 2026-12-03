// const express = require('express');
// const fs= require("fs")
// const app = express()
// const port = 3000
// const path= require("path");
// let sortedpath=path.join(__dirname,"sorted");
// let a=fs.readdirSync("test-unit");
// async function moveFile(oldPath, newPath) {
//   // Ensure destination directory exists
//    fs.mkdirSync(path.dirname(newPath), { recursive: true });

//   try {
//     // Attempt native rename (fast, same device)
//      fs.renameSync(oldPath, newPath);
//   } catch (error) {
//     // Handle cross-device move (copy + delete)
//     if (error.code === 'EXDEV') {
//        fs.copyFilesync(oldPath, newPath);
//        fs.unlinksync(oldPath);
//     } else {
//       throw error;
//     }
//   }
// }
// function createfolder(a){
// for (const element of a) {
//   let ext=path.extname(element)
//   const oldpath=path.join(__dirname,"test-unit",element);
//   ext=ext.slice(1);
//   // console.log(`${element}->${ext}`);
//   // mkdirSync(path, options) creates a folder synchronously.
//   // path.join(sortedpath, ext) builds a path like "sorted/js".
//   // { recursive: true } also creates missing parent folders and avoids an error if the folder exists.
//   fs.mkdirSync(path.join(sortedpath, ext), { recursive: true });
//   // rename() needs a file destination, not just the sorted directory.
//   moveFile(oldpath, path.join(sortedpath, ext, element))
//   .then(() => console.log('File moved successfully'))
//   .catch(console.error);
// }
// }
// createfolder(a);

// You have to write a Node.js program to clear clutter inside of a directory and organize the contents of that directory into different folders

// for example, these files become:

// 1. name.jpg
// 2. name.png
// 3. this.pdf 
// 4. harry.zip
// 5. Rohan.zip
// 6. cat.jpg 
// 7. harry.pdf

// this: 
// jpg/name.jpg, jpg/cat.jpg 
// png/name.png 
// pdf/this.pdf pdf/harry.pdf
// zip/harry.zip zip/Rohan.zip

import fs from "fs/promises"
import fsn from "fs"
import path from "path"

const basepath = "C:\\Users\\iitia\\Downloads\\Sigma Web Development Course\\Sigma-Web-Dev-Course\\Video 93"

let files = await fs.readdir(basepath)

for (const item of files) {
    console.log("running for ", item)
    let ext = item.split(".")[item.split(".").length - 1]
    if (ext != "js" && ext != "json" && item.split(".").length > 1) {


        if (fsn.existsSync(path.join(basepath, ext))) {
            // Move the file to this directory if its not a js or json file
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }
        else {
            fs.mkdir(ext)
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }
    }

}