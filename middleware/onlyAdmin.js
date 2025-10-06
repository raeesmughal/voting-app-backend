const asyncHandler = require('express-async-handler');

const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;




const onlyAdminMiddleware = asyncHandler(async (req, res,next) => {

    const headers = req.headers.authorization;

    if (!headers || !headers.startsWith('Bearer ')) {
        res.status(400);
        throw new Error('Headers not found');
    }

    const token = headers.split(' ')[1];

    if (!token) {
        res.status(404);
        throw new Error('Token not found');
    }

    try {

        const decoded = await jwt.verify(token, JWT_SECRET);

        const user = await User.findById(decoded._id).select('-password');

        if (!user) {
            res.status(400);
            throw new Error('while decoding, unable to find user');
        }

        if (user.role != 'admin') {
            res.status(401);
            throw new Error('only admin can access this route');
        }


        req.user = user;

        next()
    } catch (er) {
        res.status(401);
        throw new Error(er.message || 'User is not authorized');
    }


})


module.exports = onlyAdminMiddleware