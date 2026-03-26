const http = require('http');
const path = require('path');
const fs = require('fs');

const port = 3001;

const filePath = path.join(__dirname, "index.html");

http.createServer((req, res) => {

    if (req.url === "/" || req.url === "/home") {

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end("Server Error");
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end("Page Not Found");
    }

}).listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});