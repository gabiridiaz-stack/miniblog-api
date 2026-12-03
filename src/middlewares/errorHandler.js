// Middleware global de errores
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  if (err.code === '23505') {
    return res.status(400).json({ error: 'El email ya está registrado' });
  }
  if (err.code === '23503') {
    return res.status(400).json({ error: 'El author o post referenciado no existe' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido' });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    error: status === 500 ? 'Error interno del servidor' : err.message,
  });
}

module.exports = errorHandler;
