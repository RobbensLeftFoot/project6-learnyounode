// Exercise 7: HTTP CLIENT

// Load the builtin http module
const http = require('http');

// Make a GET request to the URL from the command line
http.get(process.argv[2], function (response) {
  // Get strings instead of Buffers
  response.setEncoding('utf8');

  
  response.on('data', function (data) {
    console.log(data);
  });

  // "error" fires if something goes wrong while receiving
  response.on('error', console.error);
}).on('error', console.error); // Catches errors making the request itself