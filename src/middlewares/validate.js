const HttpError = require('../utils/HttpError');

const isBlank = (v) => typeof v !== 'string' || v.trim() === '';
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isId = (v) => Number.isInteger(Number(v)) && Number(v) > 0;

// Para router.param('id', validateId)
function validateId(req, res, next, value) {
  if (!isId(value)) return next(new HttpError(400, 'El id debe ser un entero positivo'));
  next();
}

function validateAuthor(req, res, next) {
  const b = req.body || {};
  if (isBlank(b.name)) return next(new HttpError(400, 'name es obligatorio y no puede estar vacío'));
  if (!isEmail(b.email)) return next(new HttpError(400, 'email es obligatorio y debe ser válido'));
  if (b.bio !== undefined && b.bio !== null && typeof b.bio !== 'string') {
    return next(new HttpError(400, 'bio debe ser texto'));
  }
  req.body = { name: b.name.trim(), email: b.email.trim().toLowerCase(), bio: b.bio };
  next();
}

function validatePost(isUpdate = false) {
  return (req, res, next) => {
    const b = req.body || {};
    if (isBlank(b.title)) return next(new HttpError(400, 'title es obligatorio y no puede estar vacío'));
    if (isBlank(b.content)) return next(new HttpError(400, 'content es obligatorio y no puede estar vacío'));
    const hasAuthor = b.author_id !== undefined && b.author_id !== null && b.author_id !== '';
    if (!isUpdate && !hasAuthor) return next(new HttpError(400, 'author_id es obligatorio'));
    if (hasAuthor && !isId(b.author_id)) return next(new HttpError(400, 'author_id debe ser un entero positivo'));
    if (b.published !== undefined && typeof b.published !== 'boolean') {
      return next(new HttpError(400, 'published debe ser booleano'));
    }
    req.body = {
      title: b.title.trim(),
      content: b.content.trim(),
      author_id: hasAuthor ? Number(b.author_id) : null,
      published: b.published,
    };
    next();
  };
}

function validateComment(req, res, next) {
  const b = req.body || {};
  if (isBlank(b.content)) return next(new HttpError(400, 'content es obligatorio y no puede estar vacío'));
  if (!isId(b.author_id)) return next(new HttpError(400, 'author_id es obligatorio y debe ser un entero positivo'));
  req.body = { content: b.content.trim(), author_id: Number(b.author_id) };
  next();
}

module.exports = { validateId, validateAuthor, validatePost, validateComment };
