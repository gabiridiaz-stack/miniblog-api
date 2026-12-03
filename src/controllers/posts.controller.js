const postsService = require('../services/posts.service');
const authorsService = require('../services/authors.service');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/HttpError');

const list = asyncHandler(async (req, res) => {
  res.status(200).json(await postsService.list());
});

const getById = asyncHandler(async (req, res) => {
  const post = await postsService.getById(req.params.id);
  if (!post) throw new HttpError(404, 'Post no encontrado');
  res.status(200).json(post);
});

const listByAuthor = asyncHandler(async (req, res) => {
  const author = await authorsService.getById(req.params.authorId);
  if (!author) throw new HttpError(404, 'Author no encontrado');
  res.status(200).json(await postsService.listByAuthor(req.params.authorId));
});

const create = asyncHandler(async (req, res) => {
  res.status(201).json(await postsService.create(req.body));
});

const update = asyncHandler(async (req, res) => {
  const post = await postsService.update(req.params.id, req.body);
  if (!post) throw new HttpError(404, 'Post no encontrado');
  res.status(200).json(post);
});

const remove = asyncHandler(async (req, res) => {
  const deleted = await postsService.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'Post no encontrado');
  res.status(204).send();
});

module.exports = { list, getById, listByAuthor, create, update, remove };
