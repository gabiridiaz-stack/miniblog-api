const pool = require('../db/pool');

const COLUMNS = 'id, post_id, author_id, content, created_at';

async function listByPost(postId) {
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM comments WHERE post_id = $1 ORDER BY created_at, id`,
    [postId]
  );
  return rows;
}

async function create(postId, { author_id, content }) {
  const { rows } = await pool.query(
    `INSERT INTO comments (post_id, author_id, content) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [postId, author_id, content]
  );
  return rows[0];
}

module.exports = { listByPost, create };
