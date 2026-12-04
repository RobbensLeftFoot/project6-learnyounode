// Exercise 12: HTTP UPPERCASERER

// Load the built-in http module
const http = require('http');

// Create an HTTP server; this function runs for every request
const server = http.createServer(function (req, res) {
  // Only handle POST requests
  if (req.method !== 'POST') {
    return res.end('Send me a POST\n');
  }

  // Each chunk of incoming data gets uppercased and sent right back
  req.on('data', function (chunk) {
    res.write(chunk.toString().toUpperCase());
  });

  // When the request body is finished, close the response
  req.on('end', function () {
    res.end();
  });
});

// Start listening on the port given as the first argument
server.listen(Number(process.argv[2]));