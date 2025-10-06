const constants = require('../constants');
const dotenv = require('dotenv').config();

const errorHandler = async (err, req, res, next) => {
    const statusCode = res.statusCode || 500;

    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            res.json({
                title: 'VALIDATION ERROR',
                statusCode: statusCode,
                message: err.message,
                stackTrace: process.env.NODE_ENV === 'production' ? null : err.stack
            });
            break;

        case constants.UNAUTHORIZED:
            res.json({
                title: 'UNAUTHORIZED',
                statusCode: statusCode,
                message: err.message,
                stackTrace: process.env.NODE_ENV === 'production' ? null : err.stack
            })
            break;
        case constants.FORBIDDEN:
            res.json({
                title: 'FORBIDDEN',
                statusCode: statusCode,
                message: err.message,
                stackTrace: process.env.NODE_ENV === 'production' ? null : err.stack
            })
            break;
        case constants.NOT_FOUND:
            res.json({
                title: 'NOT_FOUND',
                statusCode: statusCode,
                message: err.message,
                stackTrace: process.env.NODE_ENV === 'production' ? null : err.stack
            })
            break;

        default:
            res.json({
                title: 'Error',
                statusCode: statusCode,
                message: err.message || "an unknown error occured",
                stackTrace: process.env.NODE_ENV === 'production' ? null : err.stack
            })
            break;
    }
}



module.exports = errorHandler;