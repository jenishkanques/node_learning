import readline from "readline";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fileName = "data.txt"

const filePath = path.join(__dirname, fileName);

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const todos = [];

const writeAndAdd = async (task, show, index, del = false) => {
    let data;
    try {
        data = await fs.readFile(filePath, "utf-8")
    }
    catch {
        await fs.writeFile(filePath, JSON.stringify(todos, null, 2))
        data = JSON.stringify(todos, null, 2)
    }

    const newDataAppend = [...JSON.parse(data), ...task];
    // todos.push(newDataAppend);
    if (typeof index === "number") {
        if ((newDataAppend?.length) > index) {
            if (del) {
                newDataAppend.splice(index, 1);
                await fs.writeFile(filePath, JSON.stringify(newDataAppend, null, 2));
                console.log("delete success");
                showMenu();
                return;
            }
            r1.question("enter a new value : ", async (value) => {
                newDataAppend.splice(index, 1, value);
                await fs.writeFile(filePath, JSON.stringify(newDataAppend, null, 2));
                console.log("task edit success");
                showMenu();
            });
            return;
        } else {
            console.log("data is not exists!");
            showMenu();
            return;
        }
    }
    if (show === "show") {
        if (JSON.parse(data)?.length === 0) {
            console.log("please add data to show");
            return;
        }
        JSON.parse(data).forEach((element, index) => {
            console.log(`${index + 1} ${element}`);
        })
        return;
    }
    await fs.writeFile(filePath, JSON.stringify(newDataAppend, null, 2))
}

const InputValue = async (option) => {
    switch (option) {
        case "1":
            r1.question("add a Task : ", async (value) => {
                await writeAndAdd([value]);
                console.log("task add success");
                showMenu();
            })
            break;
        case "2":
            await writeAndAdd([], "show");
            showMenu();
            break;
        case "3":
            console.log("good bye");
            r1.close();
            break;
        case "4":
            r1.question("enter an index you wnat to edit : ", async (value) => {
                if (isNaN(+value)) {
                    console.log("value is not a Number");
                    showMenu();
                    return
                }
                await writeAndAdd([], "", +value);

            })
            break;
        case "5":
            r1.question("enter an index you wnat to delete : ", async (value) => {
                if (isNaN(+value)) {
                    console.log("value is not a Number");
                    showMenu();
                    return
                }
                await writeAndAdd([], "", +value, true);

            })
            break;
        default:
            console.log("invalid Input, please try again");
            showMenu();
    }
}

const showMenu = () => {
    console.log("\npress 1 to add task");
    console.log("press 2 to view task");
    console.log("press 3 to Exit");
    console.log("press 4 to edit a data");
    console.log("press 5 to delete a data");
    r1.question("enter a option : ", InputValue)


}



showMenu();