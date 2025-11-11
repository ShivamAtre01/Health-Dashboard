const router = require('express').Router();
const { getVaccines, getSummary } = require('../controllers/vaccineController');


router.get('/vaccines', getVaccines);
router.get('/summary', getSummary);


module.exports = router;