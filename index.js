//! 1 video
//! path details
// const path = require("path");



// console.log(__dirname);
// console.log(__filename);

// const file = path.join("today", "is", "friday", "node.js");

// const resolve = path.resolve(file);
// const join = path.join(file);
// const dirname = path.dirname(file);
// const extname = path.extname(file);
// const basename = path.basename(file);
// const parse = path.parse(file);



// console.log({ resolve, join, dirname, basename, extname, parse, sep: path.sep });

//! path details

//! 2 video
//? os details

// const os = require("os");

// console.log("arch", os.arch());
// console.log("cpus", os.cpus());
// console.log("freemem", os.freemem());
// console.log("hostname", os.hostname());
// console.log("networkInterfaces", os.networkInterfaces());
// console.log("platform", os.platform());
// console.log("userInfo", os.userInfo());
// console.log("version", os.version());
// console.log("machine", os.machine());
// console.log("uptime", os.uptime());
// console.log("totalmem", os.totalmem());
// console.log("release", os.release());
// console.log("loadavg", os.loadavg());
// console.log("tmpdir", os.tmpdir());
// console.log("getPriority", os.getPriority());
// console.log("availableParallelism", os.availableParallelism());


//? os details

//! sync and async way file create update delete
//! 3,4,5 video 
const fs = require("fs");
const path = require("path");
const os = require("os");
const promise = require("fs/promises");

const fileName = "text.txt"
const filepath = path.join(__dirname, fileName);

//? sync way

// create a file and write if file already exist then its not create its overwrite we pass
// const createFileAdd = fs.writeFileSync(filepath, "hello this is i add!ddddd", "utf-8");


// see how we read we create a file that how see
// const readFile = fs.readFileSync(filepath, "utf8");
// console.log(readFile);


// modified a file and write if file already exist then its not create its overwrite we pass
// const modifiedFile = fs.appendFileSync(filepath, `\n pc update Time : ${os.uptime()}`, "utf-8");

// lets see how we delete a file
// const deleteFile = fs.unlinkSync(filepath);

// how to rename a file see
// const newfile = "textModified.txt"
// const newPath = path.join(__dirname, newfile)
// const renameFile = fs.renameSync(filepath, newPath)

//? async way

// write async way if doesnt exist file then create if exist then its override
// const Asyncwrite = fs.writeFile(filepath, "this is initial data", "utf-8", (err) => {
//     if (err) console.error(err);
// })


// read a file
// const AsyncRead = fs.readFile(filepath, "utf-8", (err, data) => {
//     if (err) console.error("file its not availabe");
//     else console.log(data);
// })

// append a file create or write a file
// const modifiedFile = fs.appendFile(filepath, `\n pc update Time : ${os.uptime()}`, "utf-8", (err, data) => {
//     if (err) console.error(err);
//     else console.log(data);
// });

// how to delete a file
// const modifiedFile = fs.unlink(filepath, (err, data) => {
//     if (err) console.error(err);
//     else console.log(data);
// });

//? promise
// promise.writeFile(fileName, "hello this is promises", "utf-8").then((res) => console.log(res)).catch((err) => console.log(err))

// promise.readFile(fileName, "utf-8").then((res) => console.log(res)).catch((err) => console.log(err))

// promise.appendFile(fileName, `\n time is : ${os.uptime}`, "utf-8").then((res) => console.log(res)).catch((err) => console.log(err))

// promise.unlink(fileName, "utf-8").then((res) => console.log(res)).catch((err) => console.log(err))

// promise.readdir(__dirname).then((res) => console.log(res)).catch((err) => console.log(err))


/**
* ! fs/promises Module - Node.js

* !Advantages:

* ! No need for manual callbacks.
* ! Cleaner and more intuitive asynchronous workflows using async/await.
* ! Suitable for modern JavaScript applications.
* ! Use Cases:

* ! Reading Files asynchronously in a non-blocking way.
* ! Writing or Appending Data to files without blocking the event loop.
* ! Performing Multiple File Operations sequentially or concurrently with promise chaining.
* ! Handling Errors Gracefully with .catch() or try...catch blocks.
*/

//? try catch using promises

// const File_ = async (key, ...args) => {
//     try {
//         const data = await promise[key](...args);
//         console.log(data ?? "Success");
//         return data;
//     } catch (err) {
//         console.error("Error:", err.message);
//     }
// };
// File_("writeFile", fileName, 'add parargegregergeger', "utf-8");
// File_("readFile", fileName, "utf-8");
// File_("appendFile", fileName, `\nuptime : ${os.uptime}`, "utf-8");
// File_("unlink", fileName,);
// File_("readdir", __dirname);






//! #IF_END





