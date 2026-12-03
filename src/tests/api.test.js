// Tests unitarios de los endpoints. Los services se mockean, así que NO necesitan base de datos.
const request = require('supertest');

jest.mock('../services/authors.service');
jest.mock('../services/posts.service');
jest.mock('../services/comments.service');

const app = require('../app');
const authors = require('../services/authors.service');
const posts = require('../services/posts.service');

afterEach(() => { jest.restoreAllMocks(); jest.resetAllMocks(); });

describe('Authors', () => {
  test('POST /authors crea un author (201)', async () => {
    authors.create.mockResolvedValue({ id: 1, name: 'Ana', email: 'ana@example.com', bio: null });
    const res = await request(app).post('/authors').send({ name: 'Ana', email: 'ana@example.com' });
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(1);
  });

  test('POST /authors sin name devuelve 400', async () => {
    const res = await request(app).post('/authors').send({ name: '  ', email: 'ana@example.com' });
    expect(res.status).toBe(400);
    expect(authors.create).not.toHaveBeenCalled();
  });

  test('POST /authors con email duplicado devuelve 400', async () => {
    authors.create.mockRejectedValue({ code: '23505' });
    const res = await request(app).post('/authors').send({ name: 'Ana', email: 'ana@example.com' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/email/i);
  });

  test('GET /authors/:id devuelve el author (200)', async () => {
    authors.getById.mockResolvedValue({ id: 1, name: 'Ana', email: 'ana@example.com' });
    const res = await request(app).get('/authors/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Ana');
  });

  test('GET /authors/:id inexistente devuelve 404', async () => {
    authors.getById.mockResolvedValue(null);
    const res = await request(app).get('/authors/999');
    expect(res.status).toBe(404);
  });

  test('GET /authors/abc devuelve 400', async () => {
    const res = await request(app).get('/authors/abc');
    expect(res.status).toBe(400);
  });

  test('DELETE /authors/:id inexistente devuelve 404', async () => {
    authors.remove.mockResolvedValue(false);
    const res = await request(app).delete('/authors/999');
    expect(res.status).toBe(404);
  });

  test('DELETE /authors/:id existente devuelve 204', async () => {
    authors.remove.mockResolvedValue(true);
    const res = await request(app).delete('/authors/1');
    expect(res.status).toBe(204);
  });
});

describe('Posts', () => {
  test('POST /posts crea un post (201)', async () => {
    posts.create.mockResolvedValue({ id: 1, title: 'Hola', content: 'Mundo', author_id: 1, published: false });
    const res = await request(app).post('/posts').send({ title: 'Hola', content: 'Mundo', author_id: 1 });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Hola');
  });

  test('POST /posts sin title devuelve 400', async () => {
    const res = await request(app).post('/posts').send({ content: 'Mundo', author_id: 1 });
    expect(res.status).toBe(400);
  });

  test('POST /posts con author_id inexistente (FK) devuelve 400', async () => {
    posts.create.mockRejectedValue({ code: '23503' });
    const res = await request(app).post('/posts').send({ title: 'Hola', content: 'Mundo', author_id: 999 });
    expect(res.status).toBe(400);
  });

  test('GET /posts/:id inexistente devuelve 404', async () => {
    posts.getById.mockResolvedValue(null);
    const res = await request(app).get('/posts/999');
    expect(res.status).toBe(404);
  });

  test('DELETE /posts/:id inexistente devuelve 404', async () => {
    posts.remove.mockResolvedValue(false);
    const res = await request(app).delete('/posts/999');
    expect(res.status).toBe(404);
  });

  test('GET /posts/author/:authorId devuelve posts con detalle del author', async () => {
    authors.getById.mockResolvedValue({ id: 1 });
    posts.listByAuthor.mockResolvedValue([{ id: 1, title: 'Hola', author_id: 1, author_name: 'Ana' }]);
    const res = await request(app).get('/posts/author/1');
    expect(res.status).toBe(200);
    expect(res.body[0].author_name).toBe('Ana');
  });
});

describe('Errores generales', () => {
  test('Error inesperado devuelve 500', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    authors.list.mockRejectedValue(new Error('boom'));
    const res = await request(app).get('/authors');
    expect(res.status).toBe(500);
  });

  test('Ruta inexistente devuelve 404', async () => {
    const res = await request(app).get('/nada');
    expect(res.status).toBe(404);
  });
});

const comments = require('../services/comments.service');

describe('Authors: cobertura adicional', () => {
  const body = { name: 'Ana actualizada', email: 'ana@example.com' };
  test('GET /authors lista autores (200)', async () => {
    authors.list.mockResolvedValue([{ id: 1, ...body }]);
    const res = await request(app).get('/authors');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ id: 1, ...body }]);
  });
  test.each([200, 404])('PUT /authors/:id devuelve %i', async status => {
    authors.update.mockResolvedValue(status === 200 ? { id: 1, ...body } : null);
    const res = await request(app).put('/authors/1').send(body);
    expect(res.status).toBe(status);
    expect(authors.update).toHaveBeenCalledTimes(1);
    if (status === 200) expect(res.body.name).toBe(body.name);
  });
  test('PUT /authors con nombre vacío devuelve 400', async () => {
    const res = await request(app).put('/authors/1').send({ ...body, name: '' });
    expect(res.status).toBe(400);
    expect(authors.update).not.toHaveBeenCalled();
  });
});

describe('Posts: cobertura adicional', () => {
  const body = { title: 'Actualizado', content: 'Texto', author_id: 1, published: true };
  test('GET /posts lista publicaciones', async () => {
    posts.list.mockResolvedValue([{ id: 1, ...body }]);
    const res = await request(app).get('/posts');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ id: 1, ...body }]);
  });
  test('GET /posts/:id devuelve publicación', async () => {
    posts.getById.mockResolvedValue({ id: 1, ...body });
    const res = await request(app).get('/posts/1');
    expect(res.status).toBe(200);
    expect(res.body.title).toBe(body.title);
  });
  test.each([200, 404])('PUT /posts/:id devuelve %i', async status => {
    posts.update.mockResolvedValue(status === 200 ? { id: 1, ...body } : null);
    const res = await request(app).put('/posts/1').send(body);
    expect(res.status).toBe(status);
    expect(posts.update).toHaveBeenCalledTimes(1);
    if (status === 200) expect(res.body.title).toBe(body.title);
  });
  test('PUT /posts sin título devuelve 400', async () => {
    const res = await request(app).put('/posts/1').send({ ...body, title: '' });
    expect(res.status).toBe(400);
    expect(posts.update).not.toHaveBeenCalled();
  });
  test('DELETE /posts/:id existente devuelve 204', async () => {
    posts.remove.mockResolvedValue(true);
    expect((await request(app).delete('/posts/1')).status).toBe(204);
  });
  test('GET /posts/author/:authorId inexistente devuelve 404', async () => {
    authors.getById.mockResolvedValue(null);
    expect((await request(app).get('/posts/author/999')).status).toBe(404);
  });
});

describe('Comments', () => {
  const body = { author_id: 1, content: 'Comentario de prueba' };
  const comment = { id: 1, post_id: 1, ...body };
  test('GET /posts/:id/comments lista comentarios', async () => {
    posts.getById.mockResolvedValue({ id: 1 });
    comments.listByPost.mockResolvedValue([comment]);
    const res = await request(app).get('/posts/1/comments');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([comment]);
  });
  test('POST /posts/:id/comments crea comentario', async () => {
    posts.getById.mockResolvedValue({ id: 1 });
    comments.create.mockResolvedValue(comment);
    const res = await request(app).post('/posts/1/comments').send(body);
    expect(res.status).toBe(201);
    expect(res.body).toEqual(comment);
  });
  test('GET comments de post inexistente devuelve 404', async () => {
    posts.getById.mockResolvedValue(null);
    expect((await request(app).get('/posts/999/comments')).status).toBe(404);
    expect(comments.listByPost).not.toHaveBeenCalled();
  });
  test('POST comments de post inexistente devuelve 404', async () => {
    posts.getById.mockResolvedValue(null);
    expect((await request(app).post('/posts/999/comments').send(body)).status).toBe(404);
    expect(comments.create).not.toHaveBeenCalled();
  });
});
