const express = require('express');
const userController = require('../controller/usercontroller');
const userRouter = express.Router();
userRouter.get('/dangky',userController.dangky);
userRouter.post('/dangky',userController.dangky);

userRouter.get('/dangnhap',userController.dangnhap);
userRouter.post('/dangnhap',userController.dangnhap);

userRouter.get('/dangxuat',userController.dangxuat);
module.exports = userRouter;