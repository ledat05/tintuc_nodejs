const express = require('express');
const tintucController = require('../controller/tintuccontroller');
const tintucRouter = express.Router();
tintucRouter.get('/', tintucController.homepage); // <-- thêm dòng này
tintucRouter.get('/homepage',tintucController.homepage);
tintucRouter.get("/loaitin/:idlt",tintucController.loaitin);
tintucRouter.get("/chitiet/:idTin",tintucController.chitiet);
tintucRouter.get('/loaitin/chitiet/:idTin', tintucController.chitiet);
tintucRouter.get('/gioithieu',tintucController.gioithieu);
tintucRouter.get('/lienhe', tintucController.lienhe);
tintucRouter.get('/timkiem', tintucController.timkiem);
module.exports = tintucRouter;