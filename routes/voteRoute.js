const authMiddleware = require('../middleware/authMiddleware');

const router = require('express').Router();

const { getVoteList, vote } = require('../controller/voteController');




router.route('/').get(getVoteList)
router.route('/:id').post(authMiddleware, vote);




module.exports = router;