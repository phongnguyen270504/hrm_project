const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {User} = require('../models/index');

const loginUser = async (email, password) =>{
    const user = await User.findOne({
        where: {
            email
             },
        });
     if (!user) {
        const error = new Error('Email hoặc mật khẩu không chính xác');
        error.statusCode = 401;
        throw error;
    }
    if (user.status !== 'Active') {
        const error = new Error('Tài khoản đã bị vô hiệu hóa');
        error.statusCode = 401;
        throw error;
    }
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );
    if (!isPasswordValid) {
        const error = new Error('Email hoặc mật khẩu không chính xác');
        error.statusCode = 401;
        throw error;
    }
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d'
        }
    );

    return {
        token,
        user: {
            id: user.id, 
            email: user.email, 
            role: user.role
        }
    }


}

module.exports={
    loginUser,
}