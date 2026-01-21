// import chalk from "chalk";
// import https from "https"


// const url = "https://official-joke-api.appspot.com/random_joke"


// const getJoke = () => {

//     https.get(url, (response) => {
//         let data = ""
//         response.on('data', (chunk) => {
//             data += chunk;
//         })

//         response.on('end', () => {
//             const joke = JSON.parse(data);
//             console.log("here is random joke");
//             console.log(chalk.red(joke.setup));
//             console.log(chalk.blue.bgRed.bold(joke.punchline));


//         })

//     })
// }

// getJoke();





import https from "https";
import chalk from "chalk";

const url = "https://dummyjson.com/products/1"

const getApiCall = () => {
    https.get(url, (response) => {
        let data = ""
        response.on("data", (chunk) => {
            data += chunk;
        })

        response.on('end', () => {
            const joke = JSON.parse(data);
            console.log(joke);

            console.log("here is random joke");
            console.log(chalk.red(joke.setup));
            console.log(chalk.blue.bgRed.bold(joke.punchline));
        });
        response.on('error', (err) => {
            console.log(`error : ${err.message}`);

        })
    })
}


getApiCall();