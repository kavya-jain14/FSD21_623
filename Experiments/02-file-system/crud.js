const fs = require('node:fs/promises');
const path = require('node:path');

async function run(file = path.join(__dirname, 'data', 'student.txt')) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, 'Name: Kavya\n', 'utf8'); // Create
  console.log('Created:', await fs.readFile(file, 'utf8')); // Read
  await fs.appendFile(file, 'Course: FSD\n', 'utf8'); // Update
  console.log('Updated:', await fs.readFile(file, 'utf8'));
  await fs.unlink(file); // Delete
  console.log('Deleted:', file);
}

if (require.main === module) {
  run().catch((error) => { console.error(error); process.exitCode = 1; });
}

module.exports = { run };
