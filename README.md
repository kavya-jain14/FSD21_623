# FSD21_623

Full Stack Development workshop work for CSE-21, organised into class tasks, assignments, and ten Node.js experiments.

## Structure

```text
FSD21_623/
├── ClassTasks/
│   ├── 01-JavaScript-Basics/
│   ├── 02-Callbacks/
│   ├── 03-Asynchronous-JavaScript/
│   ├── 04-Fetch-API/
│   ├── 05-File-System-Module/
│   ├── 06-Event-Module/
│   └── 07-HTTP-Module/
├── Assignments/
│   ├── 01-Promises-Async-Await/
│   ├── 02-Product-API/
│   ├── 03-Portfolio-Express/
│   ├── 04-React-Express/
│   ├── 05-Campus-Help-Desk/
│   ├── 06-Notes-App/
│   └── Extra-Bouncing-Ball/
└── Experiments/
    ├── 01-events/
    ├── 02-file-system/
    ├── 03-http-server/
    ├── 04-graphql/
    ├── 05-http-routes/
    ├── 06-express-pages/
    ├── 07-mongodb-setup/
    ├── 08-mongodb-crud/
    ├── 09-students-rest-api/
    ├── 10-github-delivery/
    └── README.md
```

Each folder contains its own instructions and can be run independently.

## Full stack assignments

| Assignment | App | Development URL |
| --- | --- | --- |
| [5](Assignments/05-Campus-Help-Desk) | Campus problem submission and ticket tracking | `http://localhost:5175` |
| [6](Assignments/06-Notes-App) | Student text notes with search, editing and pinning | `http://localhost:5176` |

For either app, use Node.js 22.12 or newer, open its folder, run `npm install`, then `npm run dev`. Both include a React frontend, Express REST API, persistent server-side JSON storage, tests and their own run instructions.

## Node.js experiments

The [Experiments](Experiments/README.md) folder contains all ten workshop experiments:

| No. | Topic |
| --- | --- |
| 1 | EventEmitter, DOM-like events, and the event loop |
| 2 | File CRUD with the `fs` module |
| 3 | Basic HTTP server with status code and headers |
| 4 | GraphQL API |
| 5 | GET, POST, PUT, and DELETE routes in Node.js |
| 6 | Express server with separate HTML pages |
| 7 | Create `studentDB.students` in MongoDB |
| 8 | MongoDB student CRUD operations |
| 9 | Express and MongoDB student REST API |
| 10 | GitHub project handoff, README, and ignore rules |

From the repository root, run:

```sh
cd Experiments
npm install
npm test
```

Run individual examples using the commands in [Experiments/README.md](Experiments/README.md). Experiments 7–9 require a running MongoDB server or a `MONGODB_URI` connection string. Keep credentials in your local environment; `.env` is ignored.
