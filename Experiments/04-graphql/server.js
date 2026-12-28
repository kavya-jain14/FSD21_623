const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student { id: ID!, name: String!, age: Int! }
  type Query { hello: String!, students: [Student!]! }
`);

const students = [
  { id: '1', name: 'Asha', age: 21 },
  { id: '2', name: 'Ravi', age: 19 }
];

const app = express();
app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: { hello: () => 'Hello from GraphQL!', students: () => students },
  graphiql: true
}));

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`GraphQL: http://localhost:${port}/graphql`));
}

module.exports = app;
