// Exercise 10: TIME SERVER
// Source: learnyounode hints, https://nodejs.org/api/net.html#netcreateserveroptions-connectionlistener

// Load the built-in net module (for raw TCP servers)
const net = require('net');

// Add a leading zero to single-digit numbers (9 -> "09")
function zeroFill(num) {
  return (num < 10 ? '0' : '') + num;
}

// Build the date string in "YYYY-MM-DD hh:mm" format
function now() {
  const d = new Date();
  return d.getFullYear() + '-' +
    zeroFill(d.getMonth() + 1) + '-' + // getMonth() starts at 0, so add 1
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