const db = require('./database');

const checkEmail = async (email) => {
    let sql = `SELECT * FROM users WHERE email = ?`;
    getEmail = await db.query(sql, email);
    if (getEmail.length > 0) {
        return true;
    }
    return false;
}
const addUser = async (userObj) => {
    //let passwordEncript = @crypt(userObj.password);
    newUserObj = { ...userObj}
    let sql = `INSERT INTO users SET ?`;
    await db.query(sql, userObj);
}
const checkLogin = async (userObj) => {
    let sql = `SELECT * FROM users WHERE email = ? AND password = ?`;
    getUser = await db.query(sql,[userObj.email, userObj.password]);
    if (getUser.length > 0) {
        return getUser[0];
    }
    return false;
}
module.exports = {checkEmail,addUser,checkLogin};
