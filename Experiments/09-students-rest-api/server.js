const { MongoClient } = require('mongodb');
const { createApp } = require('./app');

async function main() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const app = createApp(client.db('studentDB').collection('students'));
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, () => console.log(`Students API: http://localhost:${port}/students`));
  const shutdown = () => server.close(() => client.close().then(() => process.exit(0)));
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

if (require.main === module) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { main };
