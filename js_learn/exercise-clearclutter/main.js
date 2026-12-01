const express = require('express');
const fs= require("fs")
const app = express()
const port = 3000
const path= require("path");
let sortedpath=path.join(__dirname,"sorted");
let a=fs.readdirSync("test-unit");
async function moveFile(oldPath, newPath) {
  // Ensure destination directory exists
   fs.mkdirSync(path.dirname(newPath), { recursive: true });

  try {
    // Attempt native rename (fast, same device)
     fs.renameSync(oldPath, newPath);
  } catch (error) {
    // Handle cross-device move (copy + delete)
    if (error.code === 'EXDEV') {
       fs.copyFilesync(oldPath, newPath);
       fs.unlinksync(oldPath);
    } else {
      throw error;
    }
  }
}
function createfolder(a){
for (const element of a) {
  let ext=path.extname(element)
  const oldpath=path.join(__dirname,"test-unit",element);
  ext=ext.slice(1);
  // console.log(`${element}->${ext}`);
  // mkdirSync(path, options) creates a folder synchronously.
  // path.join(sortedpath, ext) builds a path like "sorted/js".
  // { recursive: true } also creates missing parent folders and avoids an error if the folder exists.
  fs.mkdirSync(path.join(sortedpath, ext), { recursive: true });
  // rename() needs a file destination, not just the sorted directory.
  moveFile(oldpath, path.join(sortedpath, ext, element))
  .then(() => console.log('File moved successfully'))
  .catch(console.error);
}
}
createfolder(a);