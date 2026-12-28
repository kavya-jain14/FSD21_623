const test = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs/promises');
const { Readable } = require('node:stream');

const { Greeter, Button } = require('../01-events/events');
const { run } = require('../02-file-system/crud');
const helloServer = require('../03-http-server/server');
const routesServer = require('../05-http-routes/server');

async function dispatch(server, method, url, body) {
  const request = Readable.from(body === undefined ? [] : [JSON.stringify(body)]);
  request.method = method;
  request.url = url;
  return new Promise((resolve) => {
    const response = {
      writeHead(status, headers) { this.status = status; this.headers = headers; },
      end(data) { resolve({ status: this.status, headers: this.headers, body: data }); }
    };
    server.emit('request', request, response);
  });
}

test('custom events and DOM-like dispatch', () => {
  const events = [];
  const greeter = new Greeter();
  greeter.on('greet', (name) => events.push(name));
  greeter.once('exit', () => events.push('exit'));
  greeter.greet('Asha');
  greeter.exit();
  greeter.exit();
  const button = new Button();
  button.addEventListener('click', (event) => events.push(event.target));
  button.dispatchEvent({ type: 'click', target: 'Save' });
  assert.deepEqual(events, ['Asha', 'exit', 'Save']);
});

test('file CRUD creates, reads, updates, and removes a file', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'fsd-crud-'));
  const file = path.join(directory, 'student.txt');
  try {
    await run(file);
    await assert.rejects(fs.access(file), { code: 'ENOENT' });
  } finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test('HTTP greeting has body, status, and headers', async () => {
  const response = await dispatch(helloServer, 'GET', '/');
  assert.equal(response.status, 200);
  assert.equal(response.headers['X-Experiment'], '03');
  assert.equal(response.body, 'Hello World\n');
});

test('GET, POST, PUT, DELETE routes', async () => {
  const post = await dispatch(routesServer, 'POST', '/items', { name: 'Book' });
  assert.equal(post.status, 201);
  const { id } = JSON.parse(post.body);
  const list = JSON.parse((await dispatch(routesServer, 'GET', '/items')).body);
  assert.equal(list.at(-1).name, 'Book');
  const put = await dispatch(routesServer, 'PUT', `/items/${id}`, { name: 'Pen' });
  assert.equal(JSON.parse(put.body).name, 'Pen');
  assert.equal((await dispatch(routesServer, 'DELETE', `/items/${id}`)).status, 200);
  assert.equal((await dispatch(routesServer, 'DELETE', `/items/${id}`)).status, 404);
});
