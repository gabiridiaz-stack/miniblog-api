const router = require('express').Router();
const posts = require('../controllers/posts.controller');
const comments = require('../controllers/comments.controller');
const { validateId, validatePost, validateComment } = require('../middlewares/validate');

router.param('id', validateId);
router.param('authorId', validateId);

router.get('/', posts.list);
// Debe ir ANTES de '/:id' para que "author" no se interprete como un id
router.get('/author/:authorId', posts.listByAuthor);
router.get('/:id', posts.getById);
router.post('/', validatePost(false), posts.create);
router.put('/:id', validatePost(true), posts.update);
router.delete('/:id', posts.remove);

// Extra credit: comments
router.get('/:id/comments', comments.listByPost);
router.post('/:id/comments', validateComment, comments.create);

module.exports = router;
