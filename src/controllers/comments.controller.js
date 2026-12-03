const commentsService = require('../services/comments.service');
const postsService = require('../services/posts.service');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/HttpError');

const listByPost = asyncHandler(async (req, res) => {
  const post = await postsService.getById(req.params.id);
  if (!post) throw new HttpError(404, 'Post no encontrado');
  res.status(200).json(await commentsService.listByPost(req.params.id));
});

const create = asyncHandler(async (req, res) => {
  const post = await postsService.getById(req.params.id);
  if (!post) throw new HttpError(404, 'Post no encontrado');
  res.status(201).json(await commentsService.create(req.params.id, req.body));
});

module.exports = { listByPost, create };
