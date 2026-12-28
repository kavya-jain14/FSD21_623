const { MongoClient } = require('mongodb');

async function main() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const db = client.db('studentDB');
    const exists = (await db.listCollections({ name: 'students' }).toArray()).length > 0;
    if (!exists) await db.createCollection('students');
    console.log(`Ready: ${db.databaseName}.students (${exists ? 'already existed' : 'created'})`);
  } finally {
    await client.close();
  }
}

if (require.main === module) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { main };
