const { Router } = require('express');
const postsController = require('../controller/posts.controller');
const postsRouter = Router();

postsRouter.get('/', postsController.GET_ALL_POSTS);
postsRouter.get('/:id', postsController.GET_BY_ID_POST);
postsRouter.post('/create', postsController.CREATE_POST);
postsRouter.put('/update/:id', postsController.UPDATE_POST);
postsRouter.delete('/delete/:id', postsController.DELETE_POST);

module.exports = postsRouter;