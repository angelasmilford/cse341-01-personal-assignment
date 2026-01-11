const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
    res.statusCode = 200; // indicates a successful response
    res.setHeader('Content-Type', 'text/plain'); // sets the content type header
    res.end('Berlinda Milford'); // returns the name of someone I know
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});