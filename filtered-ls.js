// Exercise 5: FILTERED LS

// Load the built-in file system and path modules
const fs = require('fs');
const path = require('path');

// First argument is the folder, second is the extension
const dir = process.argv[2];
const ext = '.' + process.argv[3];

// Read the folder list is an array of file names
fs.readdir(dir, function (err, list) {
  // Stop if there was an error
  if (err) {
    return console.error(err);
  }

  // Print each file whose extension matches
  list.forEach(function (file) {
    if (path.extname(file) === ext) {
      console.log(file);
    }
  });
});