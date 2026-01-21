/**
 * ? Event Module - Node.js

 * ! EventEmitter is a core module in Node.js used to create and handle custom events.
 * ! It is part of the events module and is often used for building event-driven systems in Node.js.

 * ! Key Methods

 * ! emit(eventName, [args])
 * ! Purpose: Emits (or triggers) an event with the specified eventName. You can also pass arguments that will be consumed by the listeners.

 * ! It’s like calling a function, but instead, it triggers all listeners (functions) attached to the specified event.

 * ! on(eventName, listener)
 * ! Purpose: Attaches a listener (a function) to a specific eventName. This listener will execute when the event is emitted.
 */


// lets create over emit predefine emitor

// class Emitor {
//     constructor() {
//         this.__KEY__ = null;
//     }
//     on(key,callBack) {
//         this.__KEY__ = { key, callBack };
//     }
//     emit(_KEY_MATCHER_,...ARGS) {

//     }
// }

// const Emit = new Emitor();


// Emit.on("greet", () => {
//     console.log("hello call");
// });

// Emit.emit("greet")

// class Emitor {
//     on(key, callBack) {
//         this[key] = callBack;
//     }
//     emit(_KEY_MATCHER_, ...ARGS) {
//         try {
//             if (typeof this[_KEY_MATCHER_] === "function") {
//                 this[_KEY_MATCHER_](...ARGS)
//                 return;
//             }
//             throw new Error("key don't match!")
//         }
//         catch (err) {
//             console.log(err.message);

//         }
//     }
// }

// const Emit = new Emitor();


// Emit.on("greet", ({ name, createdBy }) => {
//     console.log(`hello my name is ${name} and its created by ${createdBy}`);
// });

// Emit.emit("greet", { name: "jk", createdBy: "dev" })



// we made advance emitor
// class Emitor {

//     constructor() {
//         this.event = {};
//     }
//     on(key, callBack) {
//         this.event[key] = callBack;
//     }
//     emit(_KEY_MATCHER_, ...ARGS) {
//         try {
//             if (typeof this[_KEY_MATCHER_] === "function") {
//                 this[_KEY_MATCHER_](...ARGS)
//                 return;
//             }
//             throw new Error("key don't match!")
//         }
//         catch (err) {
//             console.log(err.message);

//         }
//     }
// }

// const Emit = new Emitor();


// Emit.on("greet", ({ name, createdBy }) => {
//     console.log(`hello my name is ${name} and its created by ${createdBy}`);
// });

// Emit.emit("greet", { name: "jk", createdBy: "dev" })






//! learn event module

// const Emitor = require("events");

// const e = new Emitor;

// e.on("greet", ({ name }) => {
//     console.log(`my name is ${name}`);
// })

// e.emit("greet", { name: "jk" });



//! Objective
//* Create a program using Node. js EventEmitter that:
//? Listens for multiple types of user events (e.g., login, logout, purchase, and profile update).
//? Tracks how many times each event is emitted.
//? Logs a summary of all event occurrences when a special summary event is triggered.
//! 1 Requirements
//? Create at least four custom events(e.g., user - login, user - logout, user - purchase, profile - update).
//? Emit these events multiple times with different arguments (e.g., username, item purchased).
//? Track and store the count of each event type.
//? Define a summary event that logs a detailed report of how many times each event was triggered.


const Emittor = require("events");
const fs = require("fs/promises");
const path = require("path");


const emittor = new Emittor();

const user = ["user-login", "user-logout", "user-purchase", "user-login", "update-profile"].reduce((acc, cur) => {
    if (typeof acc[cur] === "undefined") {
        acc[cur] = 0
    }
    return acc;
}, {});

const fileName = "data.txt"
const filePath = path.join(__dirname, fileName);


let fileQueue = Promise.resolve();

const sync = [];
let write = false;


// const modifiedFile = (__key__) => {
//     fileQueue = fileQueue.then(async () => {
//         let data;
//         try {
//             data = await fs.readFile(filePath, "utf-8");
//         }


//         catch (err) {
//             await fs.writeFile(filePath, JSON.stringify(user, null, 2));
//             data = JSON.stringify(user);
//         }
//         const newData = JSON.parse(data);
//         newData[__key__] = (newData[__key__] || 0) + 1;

//         await fs.writeFile(filePath, JSON.stringify(newData, null, 2));
//         console.log(newData, "newData -");

//     }).catch(console.error);
//     return fileQueue;
// }

const handleHelper = async () => {
    if (write || sync.length === 0) return;
    write = true;
    const key = sync.shift();
    try {
        let data;
        try {
            data = await fs.readFile(filePath, "utf-8");
        }
        catch (err) {
            await fs.writeFile(filePath, JSON.stringify(user, null, 2));
            data = JSON.stringify(user);
        }
        const newData = JSON.parse(data);
        newData[key] = (newData[key] || 0) + 1;

        await fs.writeFile(filePath, JSON.stringify(newData, null, 2));
        console.log(newData, "newData -");

    }
    catch (err) {

    }
    finally {
        // pass data in queue to execute
        write = false;
        handleHelper();
    }
}


const modifiedFile = (__key__) => {
    sync.push(__key__);
    handleHelper()
}


const updateProfile = async (updateValue) => {


    await modifiedFile("update-profile");
    Object.entries(updateValue).forEach(([key, value]) => {
        console.log(`${key} is updated to ${value}`);
    })
}

const userLogin = async (Login) => {
    await modifiedFile("user-login");
    console.log(`${Login} is login success`);
}

const userLogout = async (Logout) => {
    await modifiedFile("user-logout");
    console.log(`${Logout} is logout success`);
}

const userPurchase = async (Purchase) => {
    await modifiedFile("user-purchase");
    console.log(`${Purchase} is purchase success`);
}

emittor.on("update-profile", updateProfile);
emittor.on("user-login", userLogin);
emittor.on("user-logout", userLogout);
emittor.on("user-purchase", userPurchase);



emittor.emit("user-login", "harshil");
emittor.emit("update-profile", { age: 22, name: "harsh" });
emittor.emit("user-purchase", "harsh");
emittor.emit("user-purchase", "harsh");
emittor.emit("user-logout", "harsh");







// const modifiedFile = async (data) => {
//     try {
//         const file = await fs.readdir(__dirname);
//         if (file?.some(i => i === fileName)) {
//             const data = await fs.readFile(filePath, "utf-8");

//             Object.entries(JSON.parse(data)).forEach(([key, value]) => {
//                 user[key] = value + user[key];
//             });
//             await fs.writeFile(filePath, JSON.stringify(user), "utf-8")
//         }
//         else {
//             await fs.writeFile(filePath, JSON.stringify(data), "utf-8");

//         }
//     }
//     catch (err) {
//         console.log(err.message);

//     }
// }















// const modifiedFile = async (newData) => {
//     try {
//         let existingData = {};

//         try {
//             // Check if file exists
//             await fs.access(filePath);
//             const fileData = await fs.readFile(filePath, "utf-8");
//             existingData = JSON.parse(fileData || "{}");
//         } catch {
//             // File does not exist, ignore
//         }

//         // Merge existing data with new data
//         Object.keys(newData).forEach((key) => {
//             newData[key] = (existingData[key] || 0) + newData[key];
//         });

//         await fs.writeFile(
//             filePath,
//             JSON.stringify(newData, null, 2),
//             "utf-8"
//         );
//     } catch (err) {
//         console.error("File Error:", err.message);
//     }
// };


// const updateProfile = async (updateValue) => {

//     user["update-profile"] += 1;
//     await modifiedFile(user);
//     Object.entries(updateValue).forEach(([key, value]) => {
//         console.log(`${key} is updated to ${value}`);
//     })
// }

// const userLogin = async (Login) => {
//     user["user-login"] += 1;
//     await modifiedFile(user);
//     console.log(`${Login} is login success`);
// }

// const userLogout = async (Logout) => {
//     user["user-logout"] += 1;
//     await modifiedFile(user);
//     console.log(`${Logout} is logout success`);
// }

// const userPurchase = async (Purchase) => {
//     user["user-purchase"] += 1;
//     await modifiedFile(user);
//     console.log(`${Purchase} is purchase success`);
// }

// emittor.on("update-profile", updateProfile);
// emittor.on("user-login", userLogin);
// emittor.on("user-logout", userLogout);
// emittor.on("user-purchase", userPurchase);


// emittor.emit("user-login", "harshil");
// emittor.emit("update-profile", { age: 22, name: "harsh" });
// emittor.emit("user-purchase", "harsh");
// emittor.emit("user-purchase", "harsh");
// emittor.emit("user-logout", "harsh");
// console.log(user);








