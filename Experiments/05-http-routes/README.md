# HTTP routes

Run `node 05-http-routes/server.js` from `Experiments`. The in-memory `/items` routes support GET, POST, PUT, and DELETE. Data resets when the server stops.

```sh
curl http://localhost:3000/items
curl -X POST http://localhost:3000/items -H 'Content-Type: application/json' -d '{"name":"Notebook"}'
curl -X PUT http://localhost:3000/items/1 -H 'Content-Type: application/json' -d '{"name":"Updated notebook"}'
curl -X DELETE http://localhost:3000/items/1
```
