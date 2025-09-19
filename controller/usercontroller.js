const userModel = require('../models/usermodel');
const md5 = require('js-md5');


const dangky = async (req, res) => {
    if (req.method === 'GET') {
        res.render('dangky', { user: {} });
    } else {
        let { password, passwordAgain, ...newUser } = req.body;

        // Kiểm tra password nhập lại có trùng không
        if (password !== passwordAgain) {
            return res.send(`
                <script>
                    alert('Mật khẩu không trùng khớp. Vui lòng nhập lại!');
                    window.location.href = '/user/dangky';
                </script>
            `);
        }

        let isDangKy = await userModel.checkEmail(newUser.email);
        if (!isDangKy) {
            newUser.password = md5(password); // Hash mật khẩu
            await userModel.addUser(newUser);
            return res.redirect('/tintuc/homepage');
        }
    }
};
const dangnhap = async (req, res) => {
    if (req.method === 'GET') {
        res.render('dangnhap', { user: { logined: req.session.logined, name: req.session.name }});
    } else {
        let userObj = req.body;
        userObj.password = md5(userObj.password);
        let user = await userModel.checkLogin(userObj);
        if (user) {
            req.session.logined = true;
            req.session.name = user.name;
        }
        res.redirect('/tintuc/homepage');
    }
};
const dangxuat = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log("Lỗi khi đăng xuất:", err);
            return res.redirect("/tintuc/homepage");
        }
        res.redirect("/tintuc/homepage");
    });
};
module.exports ={dangky,dangnhap,dangxuat};