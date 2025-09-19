const { name } = require('ejs');
const tintucModel = require('../models/tintucmodel');

const homepage = async (req, res) => {
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheLoai();
    let listObj = [];
    for (const theloai of theloais) {
        let loaitinByTheloai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheloai.length > 0) {
            let tinNoiBatByTheLoai = await tintucModel.getTinNoiBatByTheLoai(theloai.id);
            listObj.push({ theloai, loaitins: loaitinByTheloai, tinNoiBat: tinNoiBatByTheLoai });
        }
    }
    let user = { logined: req.session.logined, name: req.session.name };
    res.render('index',  { listObj, slides, user });
}
const loaitin = async (req, res) => {
    let idLT = req.params.idlt;
    let page = parseInt(req.query.page) || 1;
    let limit = 6;

    let totalTin = await tintucModel.countTinByLoaiTin(idLT);
    let totalPages = Math.ceil(totalTin / limit);

    
    let tinByLoaiTin = await tintucModel.getTinByLoaiTin(idLT,page,limit);
    let theLoaiLoaiTin = await tintucModel.getTheLoaiLoaiTin(idLT);

    let theloais = await tintucModel.getAllTheLoai();
    let listObj = [];
    for (const theloai of theloais) {
        let loaitinByTheloai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheloai.length > 0) {
            listObj.push({ theloai, loaitins: loaitinByTheloai });
        }
    }
       let user = { logined: req.session.logined, name: req.session.name };
    res.render('loaitin', { listObj, tins: tinByLoaiTin, breadcrumb: theLoaiLoaiTin,page,totalPages,user });
};
const gioithieu = async (req,res) =>{
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheLoai();

    let listObj = [];
    for (const theloai of theloais) {
        let loaiTinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaiTinByTheLoai.length > 0) {
            listObj.push({ theloai, loaitins: loaiTinByTheLoai });
        }
    }
    res.render('gioithieu', { listObj, slides, user: {} });
};
const lienhe = async (req, res) => {
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheLoai();

    let listObj = [];
    for (const theloai of theloais) {
        let loaiTinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaiTinByTheLoai.length > 0) {
            listObj.push({ theloai, loaitins: loaiTinByTheLoai });
        }
    }
    res.render('lienhe', { listObj, slides, user: {} });
}
const chitiet = async (req, res) => {
    let idTin = req.params.idTin;
    let tin = await tintucModel.getTinbyIdTin(idTin);
    let tinLienQuan = await tintucModel.get4TinLienQuan(tin.idLoaiTin, idTin);
    let theLoaiLoaiTin = await tintucModel.getTheLoaiLoaiTin(tin.idLoaiTin);
    let idTheLoaiByIdTin = await tintucModel.getIdTheLoaiByIdTin(idTin);
    let tinNoiBat = await tintucModel.get4TinNoiBat(idTheLoaiByIdTin, idTin);
    let comments = await tintucModel.getCommentByIdTin(idTin);
    let user = { logined: req.session.logined, name: req.session.name };

    res.render('chitiet',{tin,tinLienQuan,tinNoiBat,comments,user})
}
const timkiem = async (req, res) => {
    let keyword = req.query.keyword || "";
    let page = parseInt(req.query.page) || 1;
    let limit = 6;

    // Lấy tổng số tin
    let allResults = await tintucModel.searchTin(keyword);
    let totalTin = allResults.length;
    let totalPages = Math.ceil(totalTin / limit);

    // Phân trang
    let offset = (page - 1) * limit;
    let results = await tintucModel.searchTinWithLimit(keyword, limit, offset);

    // Tính phạm vi trang hiển thị
    let offsetPage = 3;
    let tuTrang = Math.max(1, page - offsetPage);
    let denTrang = Math.min(totalPages, page + offsetPage);

    // Lấy slide + thể loại (giống các trang khác)
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheLoai();

    let listObj = [];
    for (const theloai of theloais) {
        let loaitinByTheloai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheloai.length > 0) {
            listObj.push({ theloai, loaitins: loaitinByTheloai });
        }
    }

    let user = { logined: req.session.logined, name: req.session.name };

    // ✅ Quan trọng: render ra view "timkiem"
    res.render("timkiem", {
        keyword,
        results,
        listObj,
        slides,
        user,
        page,
        totalPages,
        tuTrang,
        denTrang
    });
};
module.exports = { homepage, loaitin, chitiet, gioithieu, lienhe, timkiem };
