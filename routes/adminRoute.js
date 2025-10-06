const router = require('express').Router();

const { users, getAllCandidates, createCandidate , getCandidate, updateCandidate, deleteCandidate} = require('../controller/adminController');




router.route('/users').get(users);
router.route('/candidates').get(getAllCandidates);
router.route('/candidate').post(createCandidate);
router.route('/candidate/:id').get(getCandidate).put(updateCandidate).delete(deleteCandidate);




module.exports = router;