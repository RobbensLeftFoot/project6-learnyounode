// Exercise 10: TIME SERVER

// Load the built-in net module 
const net = require('net');

// Add a leading zero to single-digit numbers (9 -> "09")
function zeroFill(num) {
  return (num < 10 ? '0' : '') + num;
}

// Build the date
function now() {
  const d = new Date();
  return d.getFullYear() + '-' +
    zeroFill(d.getMonth() + 1) + '-' + 
    zeroFill(d.getDate()) + ' ' +
    zeroFill(d.getHours()) + ':' +
    zeroFill(d.getMinutes());
}

// Create a server; this function runs every time someone connects
const server = net.createServer(function (socket) {
  // Send the date with a newline, then close the connection
  socket.end(now() + '\n');
});

// Start listening on the port given as the first argument
server.listen(Number(process.argv[2]));