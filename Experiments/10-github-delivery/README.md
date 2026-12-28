# GitHub delivery of the MongoDB + Express project

The complete project is [`../09-students-rest-api`](../09-students-rest-api/README.md). It is stored in this repository under `Experiments/09-students-rest-api` with separate `app.js` (routes), `server.js` (MongoDB connection and startup), and a README with usage examples. Dependencies and run scripts are in [`../package.json`](../package.json), and [`../.gitignore`](../.gitignore) excludes `node_modules`, `.env`, and generated data. [`../.env.example`](../.env.example) lists the environment variable names without credentials.

To reproduce after cloning the GitHub repository:

```sh
cd Experiments
npm install
npm run mongo:setup
npm run students
```

Start MongoDB locally before those commands, or export `MONGODB_URI` with your Atlas URI. Open another terminal for the `curl` examples in experiment 9. Experiment 10 is the repository packaging and handoff of the project from experiment 9.
