# Express + MongoDB student REST API

From `Experiments`, run `npm install`, start MongoDB, then run `npm run students`. Set `MONGODB_URI` for Atlas or a non-default local server. The API uses `studentDB.students`.

```sh
curl -X POST http://localhost:3000/students -H 'Content-Type: application/json' -d '{"name":"Asha","age":21}'
curl http://localhost:3000/students
curl -X PUT http://localhost:3000/students/REPLACE_WITH_ID -H 'Content-Type: application/json' -d '{"name":"Asha","age":22}'
curl -X DELETE http://localhost:3000/students/REPLACE_WITH_ID
```

POST returns 201, GET returns a JSON array, PUT updates by MongoDB ObjectId, and DELETE returns 204. Invalid input returns 400 and a missing student returns 404.
