const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const CONNECTION_STRING = process.env.CONNECTION_STRING;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(CONNECTION_STRING);

        console.log('mongodb connected', conn.connection.name, conn.connection.host)

    } catch (er) {
        console.log(er);
        process.exit(er);
    }
}


module.exports = connectDB;