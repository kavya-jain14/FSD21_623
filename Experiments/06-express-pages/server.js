const express = require('express');
const path = require('node:path');

const app = express();
const page = (name) => path.join(__dirname, 'pages', name);

app.get('/', (_request, response) => response.sendFile(page('index.html')));
app.get('/about', (_request, response) => response.sendFile(page('about.html')));
app.get('/contact', (_request, response) => response.sendFile(page('contact.html')));

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`Pages: http://localhost:${port}`));
}

module.exports = app;
