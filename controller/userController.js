const asyncHandler = require('express-async-handler');
const User = require('../models//userModel');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_EMAILS = process.env.ADMIN_EMAILS;





// @desc create new user 
// @route POST /user/signup
// @access public
const signup = asyncHandler(async (req, res) => {

    const { name, email, password, age } = req.body;


    if (!name || !email || !password || !age) {
        res.status(400);
        throw new Error('All fields are required');
    }

    const findUser = await User.findOne({ email });

    if (findUser) {
        res.status(400);
        throw new Error('User with this email already exists');
    }

    let role = 'voter';

    if (ADMIN_EMAILS.includes(email)) {
        role = "admin"
    }



    const user = new User({ name, email, password, age, role });
    await user.save();




    if (!user) {
        res.status(200);
        throw new Error('new user data is not valid');
    }

    const payload = {
        email: user.email,
        _id: user._id,
    }

    const token = jwt.sign(payload, JWT_SECRET);

    res.status(200).json({ token });

})




// @desc login user
// @route POST /user/login
// @access public
const login = asyncHandler(async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error('All fields are required');
    }

    const user = await User.findOne({ email });

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    const passwordMatch = await user.comparePassword(password);

    if (!passwordMatch) {
        res.status(400);
        throw new Error('incorrect Password');
    }


    const payload = {
        email: user.email,
        _id: user._id,

    }

    const token = await jwt.sign(payload, JWT_SECRET);

    res.status(200).json({ token });

})


// @desc get your profile
// @route GET /user/profile
// @access private

const profile = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
})






module.exports = { signup, login, profile };