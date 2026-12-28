const { MongoClient } = require('mongodb');

const seed = [
  { _id: 'experiment-8-1', name: 'Asha', age: 19 },
  { _id: 'experiment-8-2', name: 'Ravi', age: 21 },
  { _id: 'experiment-8-3', name: 'Neha', age: 23 },
  { _id: 'experiment-8-4', name: 'Arjun', age: 20 },
  { _id: 'experiment-8-5', name: 'Meera', age: 22 }
];

async function main() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');
    // Upserts keep this example safe to rerun without duplicate demo records.
    for (const student of seed) {
      await students.updateOne({ _id: student._id }, { $set: { name: student.name, age: student.age } }, { upsert: true });
    }
    console.log('Inserted or refreshed five student records');
    console.log('Older than 20:', await students.find({ age: { $gt: 20 } }).toArray());
    console.log('Updated:', await students.updateOne({ _id: 'experiment-8-2' }, { $set: { age: 24 } }));
    console.log('Deleted:', await students.deleteOne({ _id: 'experiment-8-5' }));
    console.log('Remaining demo records:', await students.find({ _id: { $in: seed.map((student) => student._id) } }).toArray());
  } finally {
    await client.close();
  }
}

if (require.main === module) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { main };
