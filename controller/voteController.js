const asyncHandler = require('express-async-handler');
const Candidate = require('../models/candidateModel');
const User = require('../models/userModel');





// @desc get all candidates
// @route GET /vote
// access public

const getVoteList = asyncHandler(async (req, res) => {

    const candidates = await Candidate.find();

    if (!candidates) {
        res.status(404);
        throw new Error('Candidates not found');
    };

    res.status(200).json(candidates);
})




// @desc vote a candidate with their id
// @route POST /vote
// access private

const vote = asyncHandler(async (req, res) => {

    const { id } = req.params;

    const userId = req.user._id;
    const user = req.user;


    if (!id) {
        res.status(400);
        throw new Error('Candidate ID required to cast a vote');
    };

    const alreadyVoted = await Candidate.findOne({ 'votes.user': userId });

    if (alreadyVoted) {
        res.status(403);
        throw new Error(`you have already voted for candidate : ${alreadyVoted.name} (${alreadyVoted.party})`)
    }



    if (user.role == 'admin') {
        res.status(403);
        throw new Error('admin cannot vote');
    }



    const updatedCandidate = await Candidate.findByIdAndUpdate(id, {
        $push: { votes: { user: userId } },
        $inc: { voteCount: 1 }
    }, {
        new: true,
        runValidators: true,
    })

    if (!updatedCandidate) {
        res.status(404);
        throw new Error('Candidate not found with the provided ID');
    };




    const updatedUser = await User.findByIdAndUpdate(userId, {
        isVoted: true,
    }, {
        new: true,
        runValidators: true,
    })



    res.status(200).json({
        message: 'Vote cast successfully!',
        candidate: {
            name: updatedCandidate.name,
            party: updatedCandidate.party,
            voteCount: updatedCandidate.voteCount,
        }
    });
})


module.exports = { getVoteList, vote }