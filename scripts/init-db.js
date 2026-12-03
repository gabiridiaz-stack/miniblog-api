// Ejecuta scripts/setup.sql y scripts/seed.sql contra DATABASE_URL.
// Uso: npm run db:init   (ATENCIÓN: borra y recrea las tablas)
const fs = require('fs');
const path = require('path');
const pool = require('../src/db/pool');

(async () => {
  try {
    for (const file of ['setup.sql', 'seed.sql']) {
      const sql = fs.readFileSync(path.join(__dirname, file), 'utf8');
      await pool.query(sql);
      console.log(`${file} ejecutado correctamente`);
    }
  } catch (err) {
    console.error('Error inicializando la base:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
