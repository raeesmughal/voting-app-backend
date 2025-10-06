const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Candidate = require('../models/candidateModel');


// @desc get all users
// @route GET /admin/users
// access private/admin

const users = asyncHandler(async (req, res) => {

    const users = await User.find();

    if (!users) {
        res.status(404);
        throw new Error('users not found');
    }

    res.status(200).json(users);

})



// @desc get all candidates
// @route GET /admin/candidates
// access private/admin

const getAllCandidates = asyncHandler(async (req, res) => {
    const candidates = await Candidate.find();

    if (!candidates) {
        res.status(404);
        throw new Error('Candidates not found');
    };

    res.status(200).json(candidates);
})




// @desc create candidate
// @route POST /admin/candidate
// access private/admin

const createCandidate = asyncHandler(async (req, res) => {
    const { name, party } = req.body;

    if (!name || !party) {
        res.status(400);
        throw new Error('all fields are required');
    }


    const candidate = new Candidate({ name, party });
    await candidate.save();

    if (!candidate) {
        res.status(400);
        throw new Error('new Candidate data is not valid');
    }

    res.status(200).json(candidate);

})




// @desc get candidate
// @route GET /admin/candidate/:id
// access private/admin

const getCandidate = asyncHandler(async (req, res) => {

    const { id } = req.params;


    const candidate = await Candidate.findById(id);

    if (!candidate) {
        res.status(400);
        throw new Error('candidate not found');
    }

    res.status(200).json(candidate);

})






// @desc update candidate
// @route PUT /admin/candidate/:id
// access private/admin

const updateCandidate = asyncHandler(async (req, res) => {

    const { id } = req.params;

    const { name, party } = req.body;

    if (!name || !party) {
        res.status(400);
        throw new Error('all fields are required');
    }


    const updated = await Candidate.findByIdAndUpdate(id, { name, party }, { new: true, runValidators: true });



    res.status(200).json(updated);
})




// @desc delete candidate
// @route DELETE /admin/candidate/:id
// access private/admin

const deleteCandidate = asyncHandler(async (req, res) => {

    const { id } = req.params;

    const deleted = await Candidate.findByIdAndDelete(id);



    res.status(200).json({message: 'candidate deleted successfully'});
})

















module.exports = { users, getAllCandidates, createCandidate, getCandidate, updateCandidate, deleteCandidate }



