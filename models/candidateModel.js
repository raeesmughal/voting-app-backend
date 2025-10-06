const mongoose = require('mongoose');



const voteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "user",
        required: true,
    },
    votedAt: {
        type: Date,
        default: Date.now,
    }
}, { _id: false }) // 🚀 disable auto _id for subdocuments



const candidateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter candidate's name"],
    },
    party: {
        type: String,
        required: [true, "Please enter canidate's party name"],
        unique: [true, 'this party name is already taken']
    },
    votes: [voteSchema],
    voteCount: {
        type: Number,
        default: 0
    }
})


module.exports = mongoose.model('Candidate', candidateSchema);