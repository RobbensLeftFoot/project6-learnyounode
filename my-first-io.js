// Exercise 3: MY FIRST I/O!

// Load the built-in file system module
const fs = require('fs');

// Read the file synchronously (waits until done), returns a Buffer
const buffer = fs.readFileSync(process.argv[2]);

// Convert the Buffer to a string
const contents = buffer.toString();

// Split on newlines, subtract 1 to get the newline count
const newlineCount = contents.split('\n').length - 1;

// Print the result
console.log(newlineCount);