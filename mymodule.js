// Exercise 6: MAKE IT MODULAR (module file)
// Source: learnyounode hints, https://nodejs.org/api/modules.html#moduleexports

// Load the built-in file system and path modules
const fs = require('fs');
const path = require('path');

// Export one function: takes a folder, an extension, and a callback
module.exports = function (dir, ext, callback) {
  // Read the folder asynchronously
  fs.readdir(dir, function (err, list) {
    // If there's an error, pass it back and stop (early return)
    if (err) {
      return callback(err);
    }

    // Keep only files with the matching extension
    const filtered = list.filter(function (file) {
      return path.extname(file) === '.' + ext;
    });

    // No error, so pass null first, then the filtered list
    callback(null, filtered);
  });
};