const {User} =require('../models');
const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
}
const createUser = async (userData) => {
    const {email, password} = userData;

    const hashedPassword = await hashPassword(password);
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
        const error = new Error('Người dùng đã tồn tại');
        error.statusCode = 400;
        throw error;
    }

    const user = await User.create({ email, password_hash: hashedPassword, role: 'Employee' });

    return user;
};

module.exports = {
    createUser,
};