import { createServer } from 'http';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const PORT = 3002;

const filePath = path.join('src', 'data', 'data.json');

//! request in browser file like index.html and script.js
const serveFile = async (res, filePath, type) => {
    try {
        const data = await readFile(filePath, 'utf8');
        res.writeHead(200, { 'Content-Type': type });
        res.end(data);
    } catch (err) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('404 page not found');
    }
};
// const serveFile = async (res, filePath, type) => {
//     try {
//         const data = await readFile(filePath, 'utf8');

//         res.writeHead(200, {
//             'Content-Type': type,
//             'Cache-Control': 'no-cache, no-store, must-revalidate',
//             Pragma: 'no-cache',
//             Expires: '0'
//         });

//         res.end(data);
//     } catch (err) {
//         res.writeHead(404, { 'Content-Type': 'text/html' });
//         res.end('404 page not found');
//     }
// };

//! read file
const getFile = async () => {
    try {
        const data = await readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        if (err.code === 'ENOENT') {
            await writeFile(filePath, JSON.stringify({}), 'utf-8');
            return {};
        }
        throw err;
    }
};

//! write file
const saveFile = async (links) => {
    await writeFile(filePath, JSON.stringify(links), 'utf-8');
};

const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            resolve(body);
        });
        req.on('error', (err) => reject(err));
    });
};

//! create server
const server = createServer(async (req, res) => {
    if (req.method === 'GET') {
        if (req.url === '/') {
            serveFile(res, path.join('src', 'public', 'index.html'), 'text/html');
        } else if (req.url === '/script.js') {
            serveFile(res, path.join('src', 'public', 'script.js'), 'text/javascript');
        } else if (req.url === '/data') {
            serveFile(res, path.join('src', 'public', 'data', 'index.html'), 'text/html');
        } else if (req.url === '/data/script.js') {
            serveFile(res, path.join('src', 'public', 'data', 'script.js'), 'text/babel');
        }
    }
    if (req.url === '/data/list') {
        getFile()
            .then((data) => {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Data fetched successfully', data }));
            })
            .catch((err) => {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end(JSON.stringify({ success: false, message: 'Error fetching data' }));
            });
    }
    if (req.method === 'POST') {
        if (req.url === '/shortener') {
            try {
                const data = await getFile();

                let body = '';
                req.on('data', (chunk) => {
                    body += chunk;
                });

                req.on('end', async () => {
                    const { url, shortUrl } = JSON.parse(body);
                    if (!url) {
                        res.writeHead(400, { 'Content-Type': 'text/plain' });
                        return res.end(JSON.stringify({ success: false, message: 'Url is Required' }));
                    }
                    // if (!urlShort) {
                    //     res.writeHead(400, { "Content-Type": "text/plain" })
                    //     return res.end("urlShort is Required")
                    // }

                    // const finalShortCode = urlShort || crypto.randomBytes(4).toString("hex");
                    const finalShortCode = shortUrl;

                    if (data?.[finalShortCode]) {
                        res.writeHead(409, { 'Content-Type': 'text/plain' });
                        return res.end(JSON.stringify({ success: false, message: 'Shorturl is already exists!' }));
                    }

                    data[finalShortCode] = url ?? 'ran';
                    await saveFile(data);
                    res.writeHead(200, { 'Content-Type': 'Application/json' });
                    res.end(
                        JSON.stringify({
                            success: true,
                            message: 'data successFully Submit!',
                            data: { [finalShortCode]: url }
                        })
                    );
                });
            } catch (err) {}
        }
    }

    if (req.method === 'DELETE') {
        const url = new URL(req.url, `http://${req.headers.host}`);

        if (url.pathname === '/data/delete') {
            try {
                const shortUrl = url.searchParams.get('shortUrl');
                const data = await getFile();

                if (!data[shortUrl]) {
                    res.writeHead(404, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ success: false, message: 'Not found' }));
                }

                delete data[shortUrl];
                await saveFile(data);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Item deleted successfully' }));
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, message: 'Error deleting item' }));
            }
        }
    }

    if (req.method === 'PUT') {
        const url = new URL(req.url, `http://${req.headers.host}`);
        if (url.pathname === '/data/update') {
            try {
                const body = await getRequestBody(req);
                const shortUrl = url.searchParams.get('shortUrl');
                const data = await getFile();
                const { url: newUrl, shortUrl: newShortUrl } = JSON.parse(body);

                if (!data[shortUrl]) {
                    res.writeHead(404, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ success: false, message: 'Not found' }));
                }

                const result = Object.entries(data).map(([key, value]) => ({ key, value }));

                const index = result.findIndex((e) => e.key === shortUrl);

                result.splice(index, 1, { key: newShortUrl, value: newUrl });
                const updatedData = result.reduce((acc, { key, value }) => {
                    acc[key] = value;
                    return acc;
                }, {});

                await saveFile(updatedData);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Item updated successfully' }));

                // delete data[shortUrl];
                // await saveFile(data);
                // res.writeHead(200, { 'Content-Type': 'application/json' });
                // res.end(JSON.stringify({ success: true, message: 'Item deleted successfully' }));
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, message: 'Error deleting item' }));
            }
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});
