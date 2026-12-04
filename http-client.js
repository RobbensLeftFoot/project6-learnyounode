// Exercise 7: HTTP CLIENT
// Source: learnyounode hints, https://nodejs.org/api/http.html#httpgeturl-options-callback

// Load the built-in http module
const http = require('http');

// Make a GET request to the URL from the command line
http.get(process.argv[2], function (response) {
  // Get strings instead of Buffers
  response.setEncoding('utf8');

  // "data" fires each time a chunk arrives; print each chunk on its own line
  response.on('data', function (data) {
    console.log(data);
  });

  // "error" fires if something goes wrong while receiving
  response.on('error', console.error);
}).on('error', console.error); // Catches errors making the request itself