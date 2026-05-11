import path from 'path';
import http from 'http';
import fs from 'fs/promises';

const PORT = 3000;

const serveFile = async (res, filePath, type) => {
    try {
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': type });
        res.end(data);
    } catch (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page not found');
    }
};

const server = http.createServer((req, res) => {
    console.log(req.url, "req.url");
    
    if (req.method === 'GET') {
        if (req.url === '/') {
            serveFile(res, path.join('src2', 'pages', 'index.html'), 'text/html');
        }
        else if (req.url === '/script.js') {
            serveFile(res, path.join('src2', 'pages', 'script.js'), 'text/babel');
        }
    }
    
});

server.listen(PORT, () => {
    console.log(`server run in : ${PORT}`);
});
