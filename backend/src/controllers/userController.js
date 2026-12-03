const userService = require('../services/userService');

const get_profile = async (req, res) =>{
    return res.status(200).json({
        message: 'Lấy thông tin người dùng thành công',
        user: req.user
    });
}

const createUser = async (req, res) => {
    try {
        const { email, password, confirmPassword } = req.body;
        if(typeof email !== 'string' || email.trim() === ''){
            return res.status(400).json({ error: 'Email không được để trống' });
        }
        if(typeof password !== 'string' || password.trim() === ''){
            return res.status(400).json({ error: 'Mật khẩu không được để trống' });
        }
        if(password !== confirmPassword){
            return res.status(400).json({ error: 'Mật khẩu xác nhận không khớp' });
        }
        const user = await userService.createUser({ email, password });
        res.status(201).json({
            message: 'Người dùng được tạo thành công',
            data: {
                id: user.id,
                email: user.email,
                role: user.role,
            }
        });
    } catch (error) {
        console.error(error);
        res.status(error.statusCode || 500).json({ 
            message: error.message || 'Lỗi máy chủ' 
        });
    }
        
    }

module.exports={
    createUser,
    get_profile,
}