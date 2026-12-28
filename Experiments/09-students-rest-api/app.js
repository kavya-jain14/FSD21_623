const express = require('express');
const { ObjectId } = require('mongodb');

function validateStudent(body) {
  if (!body || typeof body.name !== 'string' || !body.name.trim() || !Number.isInteger(body.age) || body.age < 0) {
    return null;
  }
  return { name: body.name.trim(), age: body.age };
}

function createApp(students) {
  const app = express();
  app.use(express.json());

  app.post('/students', async (request, response, next) => {
    try {
      const student = validateStudent(request.body);
      if (!student) return response.status(400).json({ error: 'name and nonnegative integer age are required' });
      const result = await students.insertOne(student);
      return response.status(201).json({ _id: result.insertedId, ...student });
    } catch (error) { return next(error); }
  });

  app.get('/students', async (_request, response, next) => {
    try { return response.json(await students.find({}).toArray()); }
    catch (error) { return next(error); }
  });

  app.put('/students/:id', async (request, response, next) => {
    if (!ObjectId.isValid(request.params.id)) return response.status(400).json({ error: 'Invalid student ID' });
    const student = validateStudent(request.body);
    if (!student) return response.status(400).json({ error: 'name and nonnegative integer age are required' });
    try {
      const _id = new ObjectId(request.params.id);
      const result = await students.updateOne({ _id }, { $set: student });
      if (!result.matchedCount) return response.status(404).json({ error: 'Student not found' });
      return response.json({ _id, ...student });
    } catch (error) { return next(error); }
  });

  app.delete('/students/:id', async (request, response, next) => {
    if (!ObjectId.isValid(request.params.id)) return response.status(400).json({ error: 'Invalid student ID' });
    try {
      const result = await students.deleteOne({ _id: new ObjectId(request.params.id) });
      if (!result.deletedCount) return response.status(404).json({ error: 'Student not found' });
      return response.status(204).end();
    } catch (error) { return next(error); }
  });

  app.use((error, _request, response, _next) => {
    console.error(error);
    response.status(500).json({ error: 'Database operation failed' });
  });
  return app;
}

module.exports = { createApp };
