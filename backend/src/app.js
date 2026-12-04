const express = require('express');

const app =express();


const authRouter = require('./routers/authRouter');
const userRouter = require('./routers/userRouter');
const departmentRouter= require('./routers/departmentRouter');
const positionRouter = require('./routers/positionRouter');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/department', departmentRouter);
app.use('/api/position', positionRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

module.exports = app;