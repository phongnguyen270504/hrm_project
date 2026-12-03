const authService = require('../services/authService');

const login = async(req, res) =>{
    try {
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if(!email || !password){
            return res.status(400).json({ message: 'Email và mật khẩu là bắt buộc' });
        }

        const result = await authService.loginUser(email, password);
        res.status(200).json({
            message: 'Đăng nhập thành công',
            data: result,
        });
    } catch (err) {
         console.error(err);

        return res.status(err.statusCode || 500).json({
            message: err.statusCode
                ? err.message
                : 'Lỗi máy chủ'
        });
    }
}

module.exports = {
    login,
}