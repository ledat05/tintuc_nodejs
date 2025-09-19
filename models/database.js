const mysql = require('mysql');
const util = require('util');
const db = mysql.createConnection({
    host: "localhost",
    user: 'root',
    password: '',
    port:3306,
    database:'tintuc_c23s'
});

db.query = util.promisify(db.query).bind(db);
db.connect((err)=>{
    if(err){
        return console.log('Lỗi kết nối mysql');
    }
    console.log('kết nối mysql thành công');
});
module.exports = db;