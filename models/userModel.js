const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter your name'],
    },
    email: {
        type: String,
        required: [true, 'Please enter your Email'],
        unique: [true, "this email already exists"],
    },
    age: {
        type: Number,
        required: [true, 'Please enter your age'],
        min: [18, 'You must be at least 18 years old to vote']
    },
    password: {
        type: String,
        required: [true, "Please enter your password"],
    },
    role: {
        type: String,
        enum: ["admin", "voter"],
        default: "voter",
        required: [true, 'Please enter your role. ( voter / admin ) ']
    },
    isVoted : {
        type : Boolean,
        default : false,
    }
    
}, {
    timestamps: true,
});



userSchema.pre('save', async function (next) {
    try {
        if (!this.isModified('password')) {
            next();
        }
        const hashedPassword = await bcrypt.hash(this.password, 10);
        this.password = hashedPassword;
        next()
    } catch (er) {
        next(er)
    }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        const isMatch = await bcrypt.compare(candidatePassword, this.password);
        return isMatch;
    } catch (er) {
        console.log(er);
        return false;
    }
}



module.exports = mongoose.model('User', userSchema);