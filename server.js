const app = require('./src/app');
const { port } = require('./src/config/env');

app.listen(port, () => console.log(`MiniBlog API escuchando en el puerto ${port}`));
