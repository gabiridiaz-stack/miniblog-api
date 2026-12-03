// Pruebas unitarias: se simula pool.query, no PostgreSQL real.
jest.mock('../db/pool', () => ({ query: jest.fn() }));
const pool = require('../db/pool');
const authors = require('../services/authors.service');
const posts = require('../services/posts.service');
const comments = require('../services/comments.service');
afterEach(() => jest.resetAllMocks());

const author = { name: 'Ana', email: 'ana@example.com' };
const post = { title: 'Hola', content: 'Mundo', author_id: 1 };
const comment = { author_id: 1, content: 'Hola' };

describe.each([
  ['authors', authors, author, [author.name, author.email, null], [author.name, author.email, null, 1]],
  ['posts', posts, post, [post.title, post.content, 1, null], [post.title, post.content, 1, null, 1]],
])('%s service', (table, service, body, createParams, updateParams) => {
  const row = { id: 1, ...body };
  test('list devuelve filas', async () => {
    pool.query.mockResolvedValue({ rows: [row] });
    expect(await service.list()).toEqual([row]);
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining(`FROM ${table}`));
  });
  test.each([true, false])('getById: existe=%s', async exists => {
    pool.query.mockResolvedValue({ rows: exists ? [row] : [] });
    expect(await service.getById(1)).toEqual(exists ? row : null);
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE id = $1'), [1]);
  });
  test('create usa parámetros SQL', async () => {
    pool.query.mockResolvedValue({ rows: [row] });
    expect(await service.create(body)).toEqual(row);
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining(`INSERT INTO ${table}`), createParams);
  });
  test.each([true, false])('update: existe=%s', async exists => {
    pool.query.mockResolvedValue({ rows: exists ? [row] : [] });
    expect(await service.update(1, body)).toEqual(exists ? row : null);
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining(`UPDATE ${table}`), updateParams);
  });
  test.each([1, 0])('remove: rowCount=%i', async rowCount => {
    pool.query.mockResolvedValue({ rowCount });
    expect(await service.remove(1)).toBe(rowCount > 0);
    expect(pool.query).toHaveBeenCalledWith(`DELETE FROM ${table} WHERE id = $1`, [1]);
  });
});

test('posts.listByAuthor utiliza JOIN y parámetro', async () => {
  const rows = [{ id: 1, author_name: 'Ana' }];
  pool.query.mockResolvedValue({ rows });
  expect(await posts.listByAuthor(1)).toEqual(rows);
  expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('JOIN authors'), [1]);
});

test('comments.listByPost devuelve filas del post', async () => {
  const rows = [{ id: 1, ...comment }];
  pool.query.mockResolvedValue({ rows });
  expect(await comments.listByPost(1)).toEqual(rows);
  expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE post_id = $1'), [1]);
});

test('comments.create utiliza parámetros SQL', async () => {
  const row = { id: 1, post_id: 1, ...comment };
  pool.query.mockResolvedValue({ rows: [row] });
  expect(await comments.create(1, comment)).toEqual(row);
  expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO comments'), [1, 1, 'Hola']);
});
