// Exercise 6: MAKE IT MODULAR (main file)

// Load our own module 
const mymodule = require('./mymodule.js');

// Call the module with the folder and extension from the command line
mymodule(process.argv[2], process.argv[3], function (err, list) {
  // Stop if there was an error
  if (err) {
    return console.error(err);
  }

  // Print each matching file on its own line
  list.forEach(function (file) {
    console.log(file);
  });
});