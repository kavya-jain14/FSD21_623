const http = require('node:http');

const server = http.createServer((_request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Experiment': '03' });
  response.end('Hello World\n');
});

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  server.listen(port, () => console.log(`Visit http://localhost:${port}`));
}

module.exports = server;
