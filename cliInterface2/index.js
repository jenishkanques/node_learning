import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import Readline from "readline";


console.log(import.meta.url,"import.meta.url");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const fileName = "data.txt"

// const filePath = path.join(__dirname, fileName);

const r1 = Readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const extension_name = ["txt", "doc", "js", "ts"];
let filePath = ""

const createData = () => {
    r1.question("enter a file data", async (value) => {
        try {
            await fs.writeFile(filePath, value);
            console.log("successfully create a file");
            r1.close();
        }
        catch {

        }
    })
}

const createExt = (fileName) => {
    r1.question("enter a file extension", async (ext) => {
        if (!(extension_name?.some(i => i === ext))) {
            console.log("error ext is wrong , please enter again");
            return createExt(fileName);
        }
        filePath = path.join(__dirname, fileName + "." + ext);
        createData();
    })
}

const createFile = () => {

    r1.question("enter a file Name", (value) => {
        createExt(value);
    })
}



createFile();