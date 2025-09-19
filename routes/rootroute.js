const express = require('express');
const tintucRouter = require('./tintucroute');
const userRouter = require('./userroute');

const rootRouter = express.Router();

rootRouter.use("/tintuc", tintucRouter);
rootRouter.use("/user", userRouter);

module.exports = rootRouter;
