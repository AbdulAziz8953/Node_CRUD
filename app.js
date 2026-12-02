const express = require('express');
require('dotenv').config();

const app = express();

const userRouter = require('./routes/userRoutes');
const db = require('./config/database');

app.use(express.json());


app.use('/api/users', userRouter);

db.sync()
.then(() => {
        console.log('Database synced');
    })
    .catch(error => {
        console.error('Error syncing database:', error);
    });

    app.listen(process.env.PORT,() => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });