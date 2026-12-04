// Exercise 8: HTTP COLLECT
// Source: learnyounode hints (approach 1), https://nodejs.org/api/http.html#httpgeturl-options-callback

// Load the built-in http module
const http = require('http');

// Make a GET request to the URL from the command line
http.get(process.argv[2], function (response) {
  // Get strings instead of Buffers
  response.setEncoding('utf8');

  // Start with an empty string to collect all the data
  let allData = '';

  // Add each chunk to the string as it arrives
  response.on('data', function (chunk) {
    allData += chunk;
  });

  // "end" fires once all chunks have arrived; now print the results
  response.on('end', function () {
    console.log(allData.length); // Number of characters
    console.log(allData);        // The full text
  });

  // Handle errors while receiving
  response.on('error', console.error);
}).on('error', console.error); // Handle errors making the request
