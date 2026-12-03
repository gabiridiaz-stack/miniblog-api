require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  databaseUrl: process.env.DATABASE_URL,
  // SSL condicional: solo si la base lo exige (p. ej. URL pública de Railway)
  ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false,
};
