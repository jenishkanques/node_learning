// import readline from "readline/promises";
// import https from "https"

// const r1 = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// const API_KEY = "41e67b47f171d93932865af9d707aa76";
// const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// const getWeather = async (url) => {
//     return new Promise((resolve, reject) => {
//         https.get(url, (res) => {
//             let data = ""
//             res.on('data', (chunk) => {
//                 data += chunk;
//             });
//             res.on('end', () => {
//                 try {
//                     resolve(JSON.parse(data));
//                 }
//                 catch (err) {
//                     reject(err);
//                 }
//             });
//             res.on('error', (err) => {
//                 reject(err);
//             })
//         })
//     })
// }

// const handleCallWeather = async () => {
//     const city = await r1.question("please enter city name to see history : ");
//     const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
//     try {
//         const weatherData = await getWeather(url);
//         if (weatherData?.cod === '404') {
//             throw new Error(weatherData?.message);
//         }
//         console.log('\nWeather Information:');
//         console.log(`City: ${weatherData.name}`);
//         console.log(`Temperature: ${weatherData.main.temp}°C`);
//         console.log(`Description: ${weatherData.weather[0].description}`);
//         console.log(`Humidity: ${weatherData.main.humidity}%`);
//         console.log(`Wind Speed: ${weatherData.wind.speed} m/s\n`);
//         r1.close();
//     }
//     catch (err) {
//         console.log(err.message);
//         return handleCallWeather();
//     }


// }


// handleCallWeather();




//! using fetch api

import readline from "readline/promises";
// import https from "https"

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const API_KEY = "41e67b47f171d93932865af9d707aa76";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const getWeather = async (url) => {
    return new Promise(async (resolve, reject) => {
        try {
            const res = await fetch(url);
            const data = await res.json();
            resolve(data);
        }
        catch (err) {
            reject(err)
        }
    })
}

const handleCallWeather = async () => {
    const city = await r1.question("please enter city name to see history : ");
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    try {
        const weatherData = await getWeather(url);
        if (weatherData?.cod === '404') {
            throw new Error(weatherData?.message);
        }
        console.log('\nWeather Information:');
        console.log(`City: ${weatherData.name}`);
        console.log(`Temperature: ${weatherData.main.temp}°C`);
        console.log(`Description: ${weatherData.weather[0].description}`);
        console.log(`Humidity: ${weatherData.main.humidity}%`);
        console.log(`Wind Speed: ${weatherData.wind.speed} m/s\n`);
        r1.close();
    }
    catch (err) {
        console.log(err.message);
        return handleCallWeather();
    }


}


handleCallWeather();
