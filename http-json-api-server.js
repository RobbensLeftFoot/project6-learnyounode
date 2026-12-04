// Exercise 13: HTTP JSON API SERVER
// Source: learnyounode hints, https://nodejs.org/api/url.html#new-urlinput-base,
// https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener

// Load the built-in http module
const http = require('http');

// Turn a Date into { hour, minute, second }
function parseTime(time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds()
  };
}

// Turn a Date into { unixtime } (milliseconds since 1 Jan 1970)
function unixTime(time) {
  return { unixtime: time.getTime() };
}

// Create an HTTP server; this function runs for every request
const server = http.createServer(function (req, res) {
  // Parse the URL (a base is needed because req.url is only the path)
  const url = new URL(req.url, 'http://example.com');

  // Turn the "iso" value from the query string into a Date
  const time = new Date(url.searchParams.get('iso'));

  // Pick the result based on the path (this is "routing")
  let result;
  if (url.pathname === '/api/parsetime') {
    result = parseTime(time);
  } else if (url.pathname === '/api/unixtime') {
    result = unixTime(time);
  }

  // If the path matched, send the result as JSON; otherwise send 404 (not found)
  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  } else {
    res.writeHead(404);
    res.end();
  }
});

// Start listening on the port given as the first argument
server.listen(Number(process.argv[2]));