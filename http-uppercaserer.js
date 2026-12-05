
// Load Node's built-in http module, which lets us create a web server
const http = require('http');

// Create the server. The function inside runs EVERY time a request comes in.
// req = the incoming request (what the client sent us)
// res = the response (what we send back)
const server = http.createServer(function (req, res) {
  // req.method tells us the request type. We only accept POST (sending data).
  // For anything else, reply with a message and stop. "return" exits the function early.
  if (req.method !== 'POST') {
    return res.end('Send me a POST\n');
  }

  // req is a STREAM: the client's text arrives in pieces called chunks.
  // The 'data' event fires once for each chunk as it arrives.
  req.on('data', function (chunk) {
    // chunk arrives as a Buffer (raw bytes), so:
    //   .toString()    -> turns the bytes into normal text
    //   .toUpperCase() -> changes the text to capital letters
    //   res.write()    -> sends that piece back to the client right away
    res.write(chunk.toString().toUpperCase());
  });

  // The 'end' event fires once the client has finished sending everything.
  // res.end() tells the client our response is complete and closes it.
  req.on('end', function () {
    res.end();
  });
});

// Start the server. It waits for requests on the port number given as the
// first command-line argument (process.argv[2]). Number() converts "8000" to 8000.
server.listen(Number(process.argv[2]));