const pool = require('../db/pool');

const COLUMNS = 'id, title, content, author_id, published, created_at';

async function list() {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM posts ORDER BY id`);
  return rows;
}

async function getById(id) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM posts WHERE id = $1`, [id]);
  return rows[0] || null;
}

// Posts de un author, incluyendo el detalle del author
async function listByAuthor(authorId) {
  const { rows } = await pool.query(
    `SELECT p.id, p.title, p.content, p.author_id, p.published, p.created_at,
            a.name AS author_name, a.email AS author_email, a.bio AS author_bio
       FROM posts p
       JOIN authors a ON a.id = p.author_id
      WHERE p.author_id = $1
      ORDER BY p.id`,
    [authorId]
  );
  return rows;
}

async function create({ title, content, author_id, published }) {
  const { rows } = await pool.query(
    `INSERT INTO posts (title, content, author_id, published)
     VALUES ($1, $2, $3, COALESCE($4, FALSE)) RETURNING ${COLUMNS}`,
    [title, content, author_id, published ?? null]
  );
  return rows[0];
}

async function update(id, { title, content, author_id, published }) {
  const { rows } = await pool.query(
    `UPDATE posts
        SET title = $1, content = $2,
            author_id = COALESCE($3, author_id),
            published = COALESCE($4, published)
      WHERE id = $5 RETURNING ${COLUMNS}`,
    [title, content, author_id ?? null, published ?? null, id]
  );
  return rows[0] || null;
}

async function remove(id) {
  const { rowCount } = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return rowCount > 0;
}

module.exports = { list, getById, listByAuthor, create, update, remove };
