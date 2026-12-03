const express = require('express');

const app =express();


const authRouter = require('./routers/authRouter');
const userRouter = require('./routers/userRouter');
const departmentRouter= require('./routers/departmentRouter');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/department', departmentRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

module.exports = app;