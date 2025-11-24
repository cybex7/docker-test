const http = require("http");

const message = process.env.APP_MESSAGE || "default message";
const port = Number(process.env.APP_PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.url === "/" || req.url === "/api" || req.url === "/api/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message }));
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(port, () => {
  console.log(`API running on port ${port}`);
});
