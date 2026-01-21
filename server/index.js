// const http = require("http");

// const server = http.createServer((req, res) => {
//     if (req.url === "/") {
//         res.setHeader("content-Type", "text/html")
//         res.write(`<h1> this is home page </h1>`);
//         res.end();
//     }
//     else if (req.url === "/contact-us") {
//         res.setHeader("content-Type", "text/html")
//         res.write(`<h1> this is contact us page </h1>`);
//         res.end();
//     }
//     else {
//         res.setHeader("content-Type", "text/html")
//         res.write(`<h1> no page Found </h1>`);
//         res.end();
//     }

// });



// const PORT = 4000;
// server.listen(PORT, () => {
//     console.log(`listing port : ${PORT}`);
// })




const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.setHeader("content-Type", "text/html");
        res.write("<h1>this is home page</h1>");
        res.end();
    }
    else if (req.url === "/contact-us") {
        res.setHeader("content-Type", "text/html");
        res.write("<h1>this is contact page</h1>");
        res.end();
    }
    else {
        res.setHeader("content-Type", "text/html");
        res.write("<h1>Not page found.</h1>");
        res.end();
    }
})


const PORT = 3000;
server.listen(PORT, () => {
    console.log(`listing Port : ${PORT}`);

})