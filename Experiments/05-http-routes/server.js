const http = require('node:http');

const items = new Map();
let nextId = 1;

function send(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let raw = '';
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > 100_000) throw new Error('Request body is too large');
  }
  try { return JSON.parse(raw); } catch { throw new Error('Invalid JSON'); }
}

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const match = /^\/items\/(\d+)$/.exec(pathname);

  try {
    if (request.method === 'GET' && pathname === '/items') {
      return send(response, 200, [...items.values()]);
    }
    if (request.method === 'POST' && pathname === '/items') {
      const body = await readJson(request);
      if (typeof body.name !== 'string' || !body.name.trim()) return send(response, 400, { error: 'name is required' });
      const item = { id: nextId++, name: body.name.trim() };
      items.set(item.id, item);
      return send(response, 201, item);
    }
    if (match && request.method === 'PUT') {
      const id = Number(match[1]);
      if (!items.has(id)) return send(response, 404, { error: 'Item not found' });
      const body = await readJson(request);
      if (typeof body.name !== 'string' || !body.name.trim()) return send(response, 400, { error: 'name is required' });
      const item = { id, name: body.name.trim() };
      items.set(id, item);
      return send(response, 200, item);
    }
    if (match && request.method === 'DELETE') {
      const deleted = items.delete(Number(match[1]));
      return send(response, deleted ? 200 : 404, deleted ? { deleted: true } : { error: 'Item not found' });
    }
    return send(response, 404, { error: 'Route not found' });
  } catch (error) {
    return send(response, 400, { error: error.message });
  }
});

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  server.listen(port, () => console.log(`Routes: http://localhost:${port}/items`));
}

module.exports = server;
