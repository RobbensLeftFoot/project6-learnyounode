// Exercise 4: MY FIRST ASYNC I/O!

// Load the built in file system module
const fs = require('fs');


fs.readFile(process.argv[2], 'utf8', function (err, data) {
  // Callback runs when reading is done; stop if there was an error
  if (err) {
    return console.error(err);
  }

  // Split on newlines, subtract 1 to get the newline count
  const newlineCount = data.split('\n').length - 1;

  // Print the result
  console.log(newlineCount);
});