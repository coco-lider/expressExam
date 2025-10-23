const { Router } = require('express');
const authRouter = require('./auth.routes');
const postsRouter = require('./posts.routes');
const mainRouter = Router();

mainRouter.use('/auth', authRouter);
mainRouter.use('/posts', postsRouter);

module.exports = mainRouter;