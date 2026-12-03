const service = require('../services/authors.service');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/HttpError');

const list = asyncHandler(async (req, res) => {
  res.status(200).json(await service.list());
});

const getById = asyncHandler(async (req, res) => {
  const author = await service.getById(req.params.id);
  if (!author) throw new HttpError(404, 'Author no encontrado');
  res.status(200).json(author);
});

const create = asyncHandler(async (req, res) => {
  res.status(201).json(await service.create(req.body));
});

const update = asyncHandler(async (req, res) => {
  const author = await service.update(req.params.id, req.body);
  if (!author) throw new HttpError(404, 'Author no encontrado');
  res.status(200).json(author);
});

const remove = asyncHandler(async (req, res) => {
  const deleted = await service.remove(req.params.id);
  if (!deleted) throw new HttpError(404, 'Author no encontrado');
  res.status(204).send();
});

module.exports = { list, getById, create, update, remove };
