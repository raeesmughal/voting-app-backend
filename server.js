const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoute = require('./routes/userRoute');
const adminRoute = require('./routes/adminRoute');
const voteRoute = require('./routes/voteRoute');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorHandler');

const onlyAdminMiddleware = require('./middleware/onlyAdmin');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

dotenv.config();
connectDB();


app.get('/', (req, res) => {
    res.send('hello homeRoute');

})

app.use('/user', userRoute);
app.use('/admin', onlyAdminMiddleware, adminRoute);
app.use('/vote',voteRoute)


app.use(errorHandler);




const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server is running at : ${PORT}`);
})