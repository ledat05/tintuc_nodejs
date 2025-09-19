const db = require('./database');

const getSlides = async () => {
    const slides = await db.query('SELECT * FROM slide');
    return slides;
}

const getAllTheLoai = async () => {
    const theloais = await db.query('SELECT * FROM theloai');
    return theloais;
}

const getLoaiTinByTheLoai = async (idTL) => {
    const loaiTinByTheLoai = await db.query('SELECT * FROM loaitin WHERE idTheLoai=?', idTL);
    return loaiTinByTheLoai;
}

const getTinNoiBatByTheLoai = async (idTL) => {
    let sql = `SELECT tintuc.* FROM loaitin INNER JOIN tintuc ON loaitin.id = tintuc.idLoaiTin 
               WHERE loaitin.idTheLoai = ? AND NoiBat = 1 
               LIMIT 0, 1`;
    const tinNoiBatByTheLoai = await db.query(sql, idTL);
    return tinNoiBatByTheLoai[0];
}
const countTinByLoaiTin = async (idLT) =>{
    let sql = `SELECT COUNT(*) AS total FROM tintuc WHERE idLoaiTin = ?`;
    const result = await db.query(sql, [idLT]);
    return result[0].total;
};
const getTinByLoaiTin = async (idLT,page =1, limit =6) => {
    let offset = (page -1) * limit;
    let sql = `SELECT * FROM tintuc WHERE idLoaiTin = ? LIMIT ? OFFSET ?`;
    const tinByLoaiTin = await db.query(sql, [idLT,limit,offset]);
    return tinByLoaiTin;
};
const getTheLoaiLoaiTin = async (idLT) => {
    let sql = `SELECT theloai.Ten as TenTL, loaitin.Ten as TenLT FROM theloai INNER JOIN loaitin ON theloai.id = loaitin.idTheLoai 
               WHERE loaitin.id = ? 
               LIMIT 0, 1`;
    const theLoaiLoaiTin = await db.query(sql, idLT);
    return theLoaiLoaiTin[0];
}
const getTinbyIdTin = async (idTin) =>{
    let sql = `SELECT * FROM tintuc WHERE id = ?`;
    const tin = await db.query(sql, idTin);
    return tin[0];
}
const get4TinLienQuan=async(idLoaiTin,idTin)=>{
    let sql = 'SELECT * FROM tintuc WHERE idLoaiTin = ? AND id <> ? LIMIT 0,4';
    const tinLienQuan = await db.query(sql,[idLoaiTin,idTin]);
    return tinLienQuan;
}
const get4TinNoiBat = async (idTL,idTin)=>{
    let sql = " SELECT tintuc.* FROM loaitin INNER JOIN tintuc ON loaitin.id = tintuc.idLoaiTin WHERE NoiBat = 1 AND idTheLoai = ? AND tintuc.id <> ?LIMIT 4";
    const tinNoiBat = await db.query(sql,[idTL,idTin]);
    return tinNoiBat;
}
const getCommentByIdTin = async (idComment)=>{
    let sql = "SELECT * FROM comment WHERE idTinTuc = ?";
    const conmment = await db.query(sql,[idComment]);
    return conmment;
}
const getIdTheLoaiByIdTin = async (idTin) => {
    let sql = `SELECT idLoaiTin FROM tintuc WHERE id = ?`;
    const idLoaiTin = await db.query(sql, idTin);
    return idLoaiTin[0].idLoaiTin;
}
const searchTin = async (keyword) => {
    let sql = "SELECT * FROM tintuc WHERE TieuDe LIKE ? OR TomTat LIKE ?";
    return await db.query(sql, [`%${keyword}%`, `%${keyword}%`]);
};
const searchTinWithLimit = async (keyword, limit, offset) => {
    let sql = `
        SELECT * FROM tintuc
        WHERE TieuDe LIKE ? OR TomTat LIKE ?
        LIMIT ? OFFSET ?
    `;
    return await db.query(sql, [`%${keyword}%`, `%${keyword}%`, limit, offset]);
};


module.exports = {getSlides,getAllTheLoai,countTinByLoaiTin,getLoaiTinByTheLoai,getTinNoiBatByTheLoai,getTinByLoaiTin,getTheLoaiLoaiTin,getTinbyIdTin,get4TinLienQuan,get4TinNoiBat,getCommentByIdTin,getIdTheLoaiByIdTin, searchTin, searchTinWithLimit};
