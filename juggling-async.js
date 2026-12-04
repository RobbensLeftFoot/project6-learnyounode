// Exercise 9: JUGGLING ASYNC

// Load the built-in http module
const http = require('http');

// Array to store each URL's result in the correct position
const results = [];

// Counts how many requests have finished
let count = 0;

function getUrl(index) {
  http.get(process.argv[2 + index], function (response) {
    response.setEncoding('utf8');

    // Collect the chunks into one string
    let allData = '';
    response.on('data', function (chunk) {
      allData += chunk;
    });

    // When this response is done, store it and count it
    response.on('end', function () {
      results[index] = allData;
      count++;

      // Only print once all 3 are done, in the original order
      if (count === 3) {
        results.forEach(function (result) {
          console.log(result);
        });
      }
    });

    response.on('error', console.error);
  }).on('error', console.error);
}

for (let i = 0; i < 3; i++) {
  getUrl(i);
}
