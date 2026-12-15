// Simple HTTP server in Node.js, which responds with different messages based on the requested URL

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to the Home Page");
  } else if (req.url === "/about") {
    res.end("Welcome to the About Page");
  } else if (req.url === "/contact") {
    res.end("Welcome to the Contact Page");
  } else {
    res.statusCode = 404;
    res.end("404 - Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
