// Synchronous vs Asynchronous

// Synchronous Code
// Tasks are executed sequentially.
// Each task blocks the next until completed.

// Asynchronous Code
// Tasks don't block execution.
// Uses callbacks, promises, or async / await.
















// sync task read a file with sync

import fs from "fs";
import path from "path"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fileName = "data.txt"

const filePath = path.join(__dirname, fileName);


// see this is work sync order
const datasync = fs.readFileSync(filePath, "utf8");
console.log(datasync); // 1

console.log("start"); // 2

//! see now we see async you see clear its run first end and then file 

fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log(data);

    }
});

console.log("end");





//! most imp how sync works v8
// v8
// • Google's high-performance JavaScript engine that
// compiles JavaScript into machine code.

//! most imp how async works libuv
//     Libuv
// • A C library that provides Node.js with cross - platform
// support for asynchronous 1 / O operations, file system,
//     networking, and more.
// • Includes the event loop and thread pool, enabling non -
//     blocking tasks like file reading, networking, and timers.



//! how its work internally

//!                                 offloading means if hevey task come then move into thread pool to work async flow.

// Main Thread
// Initialize Program
// Top level code
// Imports Modules
// Registers Event
// Callbacks
// Start Event Loop


// Thread Pool


//  1 Thread
//  2 Thread
//  3 Thread
//  4 Thread

// • Thread pool by default has 4 threads.
// • Event loop, and thread pool are part of Libuv which
// offloads heavy tasks to thread pool.
// • Heavy tasks include file system, cryptography,
//     compression, etc.




// SYNC FLOW DIAGRAM

// JS Thread
//    ↓
// readFileSync
//    ↓
// libuv(sync)
//    ↓
// OS(blocking) -> main js thread  pause   JS is literally waiting
//    ↓
// Data returned -> main js thread resume
//    ↓
// JS continues



// ASYNC FLOW DIAGRAM

// JS Thread
//    ↓
// readFile
//    ↓
// Node API
//    ↓
// libuv
//    ↓
// Worker Thread // see now its on worker thread so js is free so its go to next step and execute code if worker thread is complete their work so its return callback in event queue and event loop check if event queue is begin so its run over code and print so data is print async behaviour
//    ↓
// Event Queue
//    ↓
// Event Loop
//    ↓
// Callback executes

