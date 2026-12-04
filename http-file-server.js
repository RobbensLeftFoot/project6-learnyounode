// Exercise 11: HTTP FILE SERVER

// Load the built-in http and fs modules
const http = require('http');
const fs = require('fs');

// First argument is the port, second is the file to serve
const port = Number(process.argv[2]);
const filePath = process.argv[3];

// Create an HTTP server; this function runs for every request
const server = http.createServer(function (req, res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Open the file as a stream and pipe it straight into the response
  fs.createReadStream(filePath).pipe(res);
});

// Start listening on the given port
server.listen(port);
