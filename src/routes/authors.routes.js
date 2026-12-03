const router = require('express').Router();
const controller = require('../controllers/authors.controller');
const { validateId, validateAuthor } = require('../middlewares/validate');

router.param('id', validateId);

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', validateAuthor, controller.create);
router.put('/:id', validateAuthor, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
