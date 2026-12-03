const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openapi = require('../openapi.json');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ name: 'MiniBlog API', docs: '/api-docs' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));
app.use('/authors', require('./routes/authors.routes'));
app.use('/posts', require('./routes/posts.routes'));

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(errorHandler);

module.exports = app;
