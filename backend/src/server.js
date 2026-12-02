const app= require('./app');
require('dotenv').config();
const sequelize = require('./config/database');
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('MySQL connected successfully');

        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to MySQL:', error.message);
    }
};

startServer();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});