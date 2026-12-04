// Exercise 13: HTTP JSON API SERVER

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

// Turn a Date into unixtime 
function unixTime(time) {
  return { unixtime: time.getTime() };
}

// Create an http server; this function runs for every request
const server = http.createServer(function (req, res) 
{

  const url = new URL(req.url, 'http://example.com');


  const time = new Date(url.searchParams.get('iso'));

  // Pick the result based on the path
  let result;
  if (url.pathname === '/api/parsetime') {
    result = parseTime(time);
  } else if (url.pathname === '/api/unixtime') {
    result = unixTime(time);
  }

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