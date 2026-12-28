# Node.js experiments

Ten workshop experiments are organized in numbered folders. Run commands from this `Experiments` directory with Node.js 18 or newer. Experiments 1, 2, 3, and 5 use only Node.js built-in modules. Run `npm install` before experiments 4, 6, 7, 8, and 9. MongoDB experiments require a running local MongoDB server or a MongoDB Atlas connection string in `MONGODB_URI`.

| No. | Folder | Run |
| --- | --- | --- |
| 1 | `01-events` | `node 01-events/events.js`; `node 01-events/event-loop.js` |
| 2 | `02-file-system` | `node 02-file-system/crud.js` |
| 3 | `03-http-server` | `node 03-http-server/server.js` |
| 4 | `04-graphql` | `npm run graphql` |
| 5 | `05-http-routes` | `node 05-http-routes/server.js` |
| 6 | `06-express-pages` | `npm run pages` |
| 7 | `07-mongodb-setup` | `npm run mongo:setup` |
| 8 | `08-mongodb-crud` | `npm run mongo:crud` |
| 9 | `09-students-rest-api` | `npm run students` |
| 10 | `10-github-delivery` | Read its README for the GitHub project handoff |

Server ports default to 3000 and can be changed with `PORT`. Start one server at a time. The scripts for experiments 7 and 8 use the same `studentDB.students` collection as experiment 9. Experiment 8 inserts five demonstration records with stable IDs, so rerunning it updates those records rather than creating duplicates.

Run `npm test` for built-in module examples. MongoDB integration needs a live database; the README in each database folder explains how to check it manually. Never commit `.env` or database credentials.
