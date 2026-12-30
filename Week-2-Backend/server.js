const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    if (req.url === '/jobs') {

        const filePath = path.join(__dirname, 'jobs.json');

        fs.readFile(filePath, 'utf8', (err, data) => {

            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading jobs data');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);

        });

    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});